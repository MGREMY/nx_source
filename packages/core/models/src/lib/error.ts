import * as z from 'zod';

const ZParamValue = z.union([z.string(), z.number(), z.boolean(), z.null()]);
const ZParams = z.record(z.string(), ZParamValue);

export const ZValidationError = z.object({
  pointer: z.string(),
  code: z.string(),
  params: ZParams.optional(),
  detail: z.string(),
});

export type ValidationError = z.infer<typeof ZValidationError>;

/** RFC 9457 ProblemDetails, as returned by the API (with its `code`, `params` and `errors` extensions) */
export const ZProblemResponse = z.object({
  type: z.string(),
  title: z.string(),
  status: z.number(),
  instance: z.string().optional(),
  traceId: z.string().optional(),
  code: z.string().optional(),
  params: ZParams.optional(),
  errors: z.array(ZValidationError).optional(),
});

export type ProblemResponse = z.infer<typeof ZProblemResponse>;
