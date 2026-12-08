import { defineConfig } from "eslint/config";

export default defineConfig([{
    languageOptions: {
        globals: {},
        ecmaVersion: 10,
        sourceType: "module",

        parserOptions: {
            ecmaFeatures: {
                jsx: true,
            },
        },
    },
}]);