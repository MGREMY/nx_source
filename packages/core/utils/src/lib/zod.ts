import { map, pipe } from 'rxjs';
import * as z from 'zod';

/** Validates an API response against a schema: a mismatch errors the stream with a `ZodError` */
export function zParse<T extends z.ZodType>(zObj: T) {
  return pipe(map((data: unknown): z.infer<T> => zObj.parse(data)));
}
