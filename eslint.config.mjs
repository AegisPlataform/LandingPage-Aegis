import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypeScript from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTypeScript,
  globalIgnores([".next/**", ".source/**", "node_modules/**"]),
  {
    rules: {
      // Prose copy uses apostrophes/quotes freely; this stylistic rule is noise here.
      "react/no-unescaped-entities": "off",
      // Reading browser state once on mount (theme, WebGL capability, in-view)
      // and setting state is the idiomatic pattern here; this new rule is too
      // strict for that case.
      "react-hooks/set-state-in-effect": "off",
    },
  },
]);
