export class CustomError extends Error {
  public code?: string;

  constructor(message: string, code?: string) {
    super(message);
    this.code = code;
  }
}

export const isDefined = <T>(
  value: T | null | undefined,
): value is NonNullable<T> => value !== undefined && value !== null;

export const isNonEmptyString = (value: unknown): value is string =>
  typeof value === 'string' && value.length > 0;

export const isNonEmptyArray = <TArray extends readonly unknown[]>(
  probableArray: TArray | undefined | null,
): probableArray is TArray & { 0: TArray[number] } =>
  Array.isArray(probableArray) &&
  typeof probableArray.length === 'number' &&
  probableArray.length > 0 &&
  0 in probableArray;

export const isAbsoluteUrl = (url: string): boolean =>
  /^https?:\/\//i.test(url);

export const ensureAbsoluteUrl = (value: string): string => {
  const trimmedValue = value.trim();

  if (isAbsoluteUrl(trimmedValue)) {
    return trimmedValue;
  }

  return `https://${trimmedValue}`;
};

type StrictEntries<T> = T extends unknown
  ? { [K in keyof T]-?: [K, T[K]] }[keyof T]
  : never;

export const typedObjectEntries = <T extends Record<string, unknown>>(
  object: T,
): Array<StrictEntries<T>> =>
  Object.entries(object) as Array<StrictEntries<T>>;
