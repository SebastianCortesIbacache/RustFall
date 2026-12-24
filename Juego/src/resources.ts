declare global {
  interface Window { rustfallResource?: (path:string)=>string; }
}

// Native URLs when served over HTTP. The standalone build resolves its own
// assets to document-local object URLs so it also works from file://.
export function resource(path:string):string {
  return window.rustfallResource?.(path)??path;
}
