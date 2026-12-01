/**
 * Component Metadata Generator
 *
 * Scans the ng-primitives and ng-primitives-extended packages, finds every `@Component`/`@Directive` class and
 * writes one JSON file per component group (accordion, button...) to tmp/, read by the documentation.
 *
 * Types are resolved with the TypeScript type checker, so that `input<ButtonVariant>()` lists the values of the cva
 * recipe it comes from. Descriptions and tags come from the JSDoc of the members (standard tags: `@default`,
 * `@deprecated`, `@see`), and from the typings of ng-primitives for the inputs/outputs forwarded from its directives.
 *
 * Playground: the own inputs of a directive whose type can be driven by a control (literal union, boolean, string,
 * number) are playground inputs. Forwarded inputs are not, unless listed in a `@playground` tag on the class:
 *
 *   /** @playground disabled *\/
 *   @Directive({ hostDirectives: [{ directive: NgpButton, inputs: ['disabled'] }] })
 *
 * Registered as sync generator on the documentation app's build target. Runs via `nx sync` or
 * `nx build documentation --sync`.
 */
import { ComponentMetadataGeneratorGeneratorSchema } from './schema';

import { createProjectGraphAsync, joinPathFragments, type Tree } from '@nx/devkit';
import type { SyncGeneratorResult } from 'nx/src/utils/sync-generators';
import {
  Project,
  SyntaxKind,
  ts,
  type ClassDeclaration,
  type Symbol as MorphSymbol,
  type Node,
  type ObjectLiteralExpression,
  type PropertyAssignment,
  type Type,
} from 'ts-morph';

import { existsSync, readdirSync, statSync } from 'fs';
import { extname, join, relative, sep } from 'path';

type InputKind = 'enum' | 'boolean' | 'string' | 'number' | 'other';
type InputValue = string | number | boolean;

interface ParsedInput {
  name: string;
  type: string;
  kind: InputKind;
  values?: InputValue[];
  required: boolean;
  description?: string;
  defaultValue?: string;
  deprecated?: string;
  see?: string[];
  forwardedFrom?: string;
  playground: boolean;
}

interface ParsedOutput {
  name: string;
  type: string;
  description?: string;
  deprecated?: string;
  forwardedFrom?: string;
}

interface ParsedDirective {
  name: string;
  type: 'component' | 'directive';
  selector: string;
  exportAs: string;
  slot?: string;
  description?: string;
  inputs: ParsedInput[];
  outputs: ParsedOutput[];
}

interface ComponentGroup {
  name: string;
  package: string;
  project: string;
  directives: ParsedDirective[];
}

interface Documentation {
  description?: string;
  defaultValue?: string;
  deprecated?: string;
  see?: string[];
}

/**
 * Recursively finds all .ts files in a directory, excluding test and story files.
 * @param dir Directory to scan
 * @returns The list of TS file paths
 */
function findTsFiles(dir: string): string[] {
  const files: string[] = [];

  if (!existsSync(dir)) return files;

  for (const entry of readdirSync(dir)) {
    const fullPath = join(dir, entry);

    if (statSync(fullPath).isDirectory()) {
      if (entry === 'node_modules' || entry.startsWith('.')) continue;
      files.push(...findTsFiles(fullPath));
    } else if (
      extname(fullPath) === '.ts' &&
      !fullPath.endsWith('.spec.ts') &&
      !fullPath.endsWith('.stories.ts')
    ) {
      files.push(fullPath);
    }
  }

  return files;
}

/**
 * Reads the JSDoc of a symbol: its description and the standard tags the documentation shows.
 * @param symbol The symbol of the member
 * @param checker The type checker
 * @returns The documentation of the member
 */
function readDocumentation(symbol: MorphSymbol, checker: ts.TypeChecker): Documentation {
  const description = ts
    .displayPartsToString(symbol.compilerSymbol.getDocumentationComment(checker))
    .trim();
  const tags = symbol.compilerSymbol.getJsDocTags(checker);
  const tagText = (tag: ts.JSDocTagInfo): string => ts.displayPartsToString(tag.text).trim();

  const defaultTag = tags.find((tag) => tag.name === 'default' || tag.name === 'defaultValue');
  const deprecatedTag = tags.find((tag) => tag.name === 'deprecated');
  const seeTags = tags.filter((tag) => tag.name === 'see');

  return {
    description: description || undefined,
    defaultValue: defaultTag ? tagText(defaultTag) : undefined,
    // A bare `@deprecated` has no text
    deprecated: deprecatedTag ? tagText(deprecatedTag) || 'Deprecated' : undefined,
    see: seeTags.length > 0 ? seeTags.map(tagText) : undefined,
  };
}

/**
 * Classifies the type an input reads, to know which control drives it in the playground.
 * @param type The type of the input value (without `undefined`)
 * @returns The kind of control and, for a union of literals, its values
 */
function classifyType(type: Type): { kind: InputKind; values?: InputValue[] } {
  const types = type.isUnion() ? type.getUnionTypes() : [type];
  const values: InputValue[] = [];

  for (const member of types) {
    if (member.isStringLiteral() || member.isNumberLiteral()) {
      values.push(member.getLiteralValue() as string | number);
    } else if (member.isBooleanLiteral()) {
      values.push(member.getText() === 'true');
    } else if (member.isBoolean()) {
      values.push(true, false);
    } else {
      values.length = 0;
      break;
    }
  }

  if (values.length > 0) {
    if (values.every((value) => typeof value === 'boolean')) return { kind: 'boolean' };

    return { kind: 'enum', values };
  }

  if (types.length === 1 && type.isString()) return { kind: 'string' };
  if (types.length === 1 && type.isNumber()) return { kind: 'number' };

  return { kind: 'other' };
}

/**
 * Resolves the type an input or output signal carries: `InputSignal<T>` and `InputSignalWithTransform<T, U>` are
 * callable and return T, `OutputEmitterRef<T>` has `emit(value: T)`.
 * @param type The type of the member
 * @param node A node to resolve the types at
 * @returns The carried type, `undefined` removed, or undefined if the member is not a signal
 */
function signalValueType(type: Type, node: Node): Type | undefined {
  const call = type.getCallSignatures()[0];
  if (call) return call.getReturnType().getNonNullableType();

  const emit = type.getProperty('emit');
  const parameter = emit?.getTypeAtLocation(node).getCallSignatures()[0]?.getParameters()[0];

  return parameter?.getTypeAtLocation(node);
}

/**
 * Displays a type as the documentation shows it, without the `import("...")` qualifiers of the typings.
 * @param type The type, if resolved
 * @param node A node to print the type at
 * @returns The type text
 */
function typeText(type: Type | undefined, node: Node): string {
  return (
    type
      ?.getText(
        node,
        ts.TypeFormatFlags.NoTruncation | ts.TypeFormatFlags.UseAliasDefinedOutsideCurrentScope
      )
      .replace(/import\("[^"]*"\)\./g, '') ?? 'unknown'
  );
}

/**
 * Lists the forwarded inputs/outputs of a `hostDirectives` entry (format `remoteName:localName`).
 * @param obj The host directive entry
 * @param property `inputs` or `outputs`
 * @returns The [remote, local] name pairs
 */
function forwardedNames(obj: ObjectLiteralExpression, property: string): [string, string][] {
  const initializer = (
    obj.getProperty(property) as PropertyAssignment | undefined
  )?.getInitializer();

  if (!initializer?.isKind(SyntaxKind.ArrayLiteralExpression)) return [];

  return initializer
    .getElements()
    .filter((element) => element.isKind(SyntaxKind.StringLiteral))
    .map((element) => {
      const [remote, local] = element
        .asKindOrThrow(SyntaxKind.StringLiteral)
        .getLiteralValue()
        .split(':');

      return [remote.trim(), (local ?? remote).trim()];
    });
}

/**
 * Maps the public names (aliases) of a compiled directive's inputs/outputs to its class properties, from its
 * `ɵdir: ɵɵDirectiveDeclaration<Class, Selector, ExportAs, Inputs, Outputs, ...>` typing:
 * `{ "checked": { "alias": "ngpSwitchChecked"; ... } }` and `{ "checkedChange": "ngpSwitchCheckedChange" }`.
 * @param definition The `ɵdir` static property
 * @returns The property name of each alias
 */
function publicAliases(definition: MorphSymbol | undefined): Map<string, string> {
  const aliases = new Map<string, string>();
  const typeNode = definition
    ?.getDeclarations()[0]
    ?.asKind(SyntaxKind.PropertyDeclaration)
    ?.getTypeNode();
  const typeArguments = typeNode?.asKind(SyntaxKind.TypeReference)?.getTypeArguments() ?? [];

  for (const typeArgument of typeArguments.slice(3, 5)) {
    for (const member of typeArgument.asKind(SyntaxKind.TypeLiteral)?.getMembers() ?? []) {
      const property = member.asKind(SyntaxKind.PropertySignature);
      const typeOfMember = property?.getTypeNode();
      // Inputs: { alias: "..." }, outputs: "..."
      const aliasNode =
        typeOfMember?.asKind(SyntaxKind.TypeLiteral)?.getProperty('"alias"')?.getTypeNode() ??
        typeOfMember;
      const alias = aliasNode
        ?.asKind(SyntaxKind.LiteralType)
        ?.getLiteral()
        .asKind(SyntaxKind.StringLiteral);

      if (property && alias)
        aliases.set(alias.getLiteralValue(), property.getName().replace(/['"]/g, ''));
    }
  }

  return aliases;
}

/**
 * Reads a string property of the decorator object.
 * @param obj The decorator object
 * @param name The property name
 * @returns The string value, empty if missing
 */
function stringProperty(obj: ObjectLiteralExpression, name: string): string {
  const initializer = (obj.getProperty(name) as PropertyAssignment | undefined)?.getInitializer();

  return initializer?.isKind(SyntaxKind.StringLiteral) ? initializer.getLiteralValue() : '';
}

/**
 * Parses a `@Component`/`@Directive` class: selector, slot, documented inputs and outputs (own and forwarded).
 * @param classDecl The class
 * @param checker The type checker
 * @returns The parsed directive, or undefined if the class is not a directive
 */
function parseClass(
  classDecl: ClassDeclaration,
  checker: ts.TypeChecker
): ParsedDirective | undefined {
  const componentDecorator = classDecl.getDecorator('Component');
  const decorator = componentDecorator ?? classDecl.getDecorator('Directive');
  const decoratorObj = decorator?.getCallExpression()?.getArguments()[0];

  if (!decorator || !decoratorObj?.isKind(SyntaxKind.ObjectLiteralExpression)) return undefined;

  // `data-mg-slot` of the host: the name the parents style this part with
  const hostInitializer = (
    decoratorObj.getProperty('host') as PropertyAssignment | undefined
  )?.getInitializer();
  const slotProperty = hostInitializer?.isKind(SyntaxKind.ObjectLiteralExpression)
    ? (hostInitializer.getProperty("'data-mg-slot'") as PropertyAssignment | undefined)
    : undefined;
  const slotInitializer = slotProperty?.getInitializer();
  const slot = slotInitializer?.isKind(SyntaxKind.StringLiteral)
    ? slotInitializer.getLiteralValue()
    : undefined;

  // Forwarded inputs the playground drives: `@playground disabled mgSwitchChecked`
  const playgroundNames = classDecl
    .getJsDocs()
    .flatMap((doc) => doc.getTags())
    .filter((tag) => tag.getTagName() === 'playground')
    .flatMap((tag) => (tag.getCommentText() ?? '').split(/[\s,]+/))
    .filter(Boolean);

  const classSymbol = classDecl.getSymbol();
  const inputs: ParsedInput[] = [];
  const outputs: ParsedOutput[] = [];

  for (const member of classDecl.getProperties()) {
    const initializer = member.getInitializer();
    if (!initializer?.isKind(SyntaxKind.CallExpression)) continue;

    const functionName = initializer.getExpression().getText();
    const symbol = member.getSymbol();
    const valueType = signalValueType(member.getType(), member);

    if (!symbol || !valueType) continue;

    const documentation = readDocumentation(symbol, checker);
    const typeArgument = initializer.getTypeArguments()[0];
    const memberType = typeArgument?.getText() ?? typeText(valueType, member);

    if (['input', 'input.required', 'model', 'model.required'].includes(functionName)) {
      const { kind, values } = classifyType(valueType);

      inputs.push({
        name: member.getName(),
        type: memberType,
        kind,
        values,
        required: functionName.endsWith('.required'),
        ...documentation,
        playground: kind !== 'other',
      });
    }

    if (
      functionName === 'model' ||
      functionName === 'model.required' ||
      functionName === 'output'
    ) {
      outputs.push({
        name: functionName === 'output' ? member.getName() : `${member.getName()}Change`,
        type: memberType,
        description: documentation.description,
        deprecated: documentation.deprecated,
      });
    }
  }

  const hostDirectives = (
    decoratorObj.getProperty('hostDirectives') as PropertyAssignment | undefined
  )?.getInitializer();

  if (hostDirectives?.isKind(SyntaxKind.ArrayLiteralExpression)) {
    for (const element of hostDirectives.getElements()) {
      if (!element.isKind(SyntaxKind.ObjectLiteralExpression)) continue;

      const directiveNode = (
        element.getProperty('directive') as PropertyAssignment | undefined
      )?.getInitializer();
      if (!directiveNode) continue;

      const directiveName = directiveNode.getText();
      const directiveType = directiveNode.getType();
      // `typeof NgpButton`: its instance type holds the input signals with their JSDoc
      const instanceType = directiveType.getConstructSignatures()[0]?.getReturnType();
      const aliases = publicAliases(directiveType.getProperty('ɵdir'));

      const resolve = (remote: string): { symbol?: MorphSymbol; valueType?: Type } => {
        const symbol = instanceType?.getProperty(aliases.get(remote) ?? remote);
        const type = symbol?.getTypeAtLocation(directiveNode);

        return { symbol, valueType: type ? signalValueType(type, directiveNode) : undefined };
      };

      for (const [remote, local] of forwardedNames(element, 'inputs')) {
        const { symbol, valueType } = resolve(remote);
        const { kind, values } = valueType
          ? classifyType(valueType)
          : { kind: 'other' as const, values: undefined };

        inputs.push({
          name: local,
          type: typeText(valueType, directiveNode),
          kind,
          values,
          required: false,
          ...(symbol ? readDocumentation(symbol, checker) : {}),
          forwardedFrom: `${directiveName}.${remote}`,
          playground: playgroundNames.includes(local) && kind !== 'other',
        });
      }

      for (const [remote, local] of forwardedNames(element, 'outputs')) {
        const { symbol, valueType } = resolve(remote);
        const documentation = symbol ? readDocumentation(symbol, checker) : {};

        outputs.push({
          name: local,
          type: typeText(valueType, directiveNode),
          description: documentation.description,
          deprecated: documentation.deprecated,
          forwardedFrom: `${directiveName}.${remote}`,
        });
      }
    }
  }

  return {
    name: classDecl.getName() ?? 'Unknown',
    type: componentDecorator ? 'component' : 'directive',
    selector: stringProperty(decoratorObj, 'selector'),
    exportAs: stringProperty(decoratorObj, 'exportAs'),
    slot,
    description: classSymbol ? readDocumentation(classSymbol, checker).description : undefined,
    inputs,
    outputs,
  };
}

export async function componentMetadataGeneratorGenerator(
  tree: Tree,
  schema: ComponentMetadataGeneratorGeneratorSchema
): Promise<SyncGeneratorResult> {
  const projectGraph = await createProjectGraphAsync();
  const projects = ['ng-primitives', 'ng-primitives-extended'].map((name) => ({
    name,
    data: projectGraph.nodes[name]?.data,
  }));

  if (projects.some((project) => !project.data)) {
    return {
      outOfSyncMessage: 'Could not find ng-primitives or ng-primitives-extended in project graph',
    };
  }

  const workspaceRoot = tree.root;
  // One program for every package: imports (@mgremy/styles, ng-primitives) are resolved through the workspace paths
  const morph = new Project({
    tsConfigFilePath: join(workspaceRoot, 'tsconfig.base.json'),
    skipAddingFilesFromTsConfig: true,
  });
  const checker = morph.getTypeChecker().compilerObject;

  for (const project of projects) {
    const projectRoot = join(workspaceRoot, project.data.root);
    const tsFiles = findTsFiles(projectRoot).filter(
      (file) => file.includes(joinPathFragments('src', 'lib')) && !file.endsWith('index.ts')
    );

    // Group files by component (accordion/src/lib/mg-accordion-item/... -> accordion)
    const componentGroups = new Map<string, string[]>();

    for (const filePath of tsFiles) {
      const componentGroup = relative(projectRoot, filePath).split(sep)[0];

      componentGroups.set(componentGroup, [
        ...(componentGroups.get(componentGroup) ?? []),
        filePath,
      ]);
    }

    for (const [componentName, files] of componentGroups) {
      const directives = files
        .flatMap((file) => morph.addSourceFileAtPath(file).getClasses())
        .map((classDecl) => parseClass(classDecl, checker))
        .filter((directive) => directive !== undefined);

      if (directives.length === 0) continue;

      const componentGroup: ComponentGroup = {
        name: componentName,
        package: `@mgremy/${project.name}`,
        project: project.data.root,
        directives,
      };

      // Output: tmp/packages/ng-primitives/metadata/accordion.json
      tree.write(
        joinPathFragments('tmp', project.data.root, 'metadata', `${componentName}.json`),
        `${JSON.stringify(componentGroup, null, 2)}\n`
      );
    }
  }
}

export default componentMetadataGeneratorGenerator;
