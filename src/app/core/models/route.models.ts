export interface StructuralRoute {
  prefix: string | null;
  suffix: string;

  get route(): string;

  construct(param: string, prefixUrl?: string): unknown;
}

export type CreateStructuralRouteFn = (
  prefix?: string | null,
  suffix?: string,
  child?: StructuralRoute,
  paramName?: string
) => StructuralRoute;
