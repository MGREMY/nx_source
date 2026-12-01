---
name: Theme
order: 6
sourceUrl: 'https://github.com/mgremy/nx_source/tree/main/packages/core/src/lib/services/theme.ts'
---

# Theme

**THEME_SERVICE** is an **InjectionToken**, handling application visual theme value and providing a
way to change it.

## Configuration

In order to configure **THEME_SERVICE**, you need to call **provideThemeConfig()**. You can give it
a custom **IThemeService** implementation.

```typescript
export const appConfig: ApplicationConfig = {
  providers: [provideThemeConfig()],
};
```

> **provideThemeConfig()** requires **provideStorageConfig()**: the chosen theme is stored.

An app initializer applies the theme before the first render. Without a stored choice, the system
preference (`prefers-color-scheme`) is used. The theme sets the `dark` or the `light` class on
`&lt;html&gt;`: the components of **@mgremy/ng-primitives** follow it (see
[Theming](/documentation/ng-primitives/theming)), and Tailwind follows it too with this variant in
the stylesheet of the application:

```css
@custom-variant dark (&:where(.dark, .dark *));
```

## Usage

```typescript
const themeService = inject(THEME_SERVICE);

themeService.theme(); // Signal<'light' | 'dark'>
themeService.setTheme('dark');
themeService.toggle();
```
