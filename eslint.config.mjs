import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

const eslintConfig = [
  ...nextVitals,
  ...nextTypescript,
  {
    rules: {
      // Apostrophes and quotes in JSX text are valid and read better than HTML entities.
      "react/no-unescaped-entities": "off",
    },
  },
];

export default eslintConfig;
