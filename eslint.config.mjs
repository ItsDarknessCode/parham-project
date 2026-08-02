import next from "eslint-config-next";

/**
 * eslint-config-next v16 ships a native flat-config array, so it is spread
 * directly — no FlatCompat shim (which throws on this config's circular
 * plugin references).
 */
const eslintConfig = [
  ...next,
  {
    ignores: [".next/**", "node_modules/**", "next-env.d.ts", "public/**"],
  },
];

export default eslintConfig;
