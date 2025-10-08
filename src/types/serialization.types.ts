export type ISODateString = string;

type NonObject = string | number | boolean | bigint | symbol | null | undefined;

type IsTuple<T> = T extends readonly [any, ...any[]] ? true : false;

export type Serialized<T> =
  T extends Date
    ? ISODateString
    : T extends NonObject
      ? T
      : T extends (...args: any[]) => any
        ? T
        : T extends readonly any[]
          ? IsTuple<T> extends true
            ? { [K in keyof T]: Serialized<T[K]> }
            : Serialized<T[number]>[]
          : { [K in keyof T]: Serialized<T[K]> };
