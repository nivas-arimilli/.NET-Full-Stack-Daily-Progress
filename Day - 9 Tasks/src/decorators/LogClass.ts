// Class decorator: runs when the decorated class is defined.
export function LogClass<T extends { new (...args: any[]): object }>(constructor: T): T {
  console.log(`[LogClass] Class decorated: ${constructor.name}`);
  return constructor;
}
