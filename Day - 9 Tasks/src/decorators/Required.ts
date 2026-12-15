// Property decorator: installs a getter/setter that rejects empty values.
export function Required(target: object, propertyKey: string): void {
  const storageKey = Symbol(`_${propertyKey}`);

  Object.defineProperty(target, propertyKey, {
    get: function (): unknown {
      return (this as Record<PropertyKey, unknown>)[storageKey];
    },
    set: function (value: unknown): void {
      const isMissing =
        value === undefined ||
        value === null ||
        (typeof value === "string" && value.trim().length === 0);

      if (isMissing) {
        throw new Error(`[Required] ${propertyKey} is required.`);
      }

      Object.defineProperty(this, storageKey, {
        value,
        writable: true,
        enumerable: false,
        configurable: true
      });
    },
    enumerable: true,
    configurable: true
  });
}
