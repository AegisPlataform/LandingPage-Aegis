import defaultMdxComponents from "fumadocs-ui/mdx";
import type { MDXComponents } from "mdx/types";

// The cast avoids a spurious conflict: React Three Fiber augments the global
// JSX namespace (for <mesh>, <group>, …), which leaks three's elements into
// MDXComponents' key set. Runtime behavior is unaffected.
export function getMDXComponents(components?: MDXComponents): MDXComponents {
  return {
    ...defaultMdxComponents,
    ...components,
  } as MDXComponents;
}
