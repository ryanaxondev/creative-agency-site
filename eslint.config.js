import js from "@eslint/js";
import pluginImport from "eslint-plugin-import";
import pluginPrettier from "eslint-plugin-prettier";
import configPrettier from "eslint-config-prettier";

export default [
    js.configs.recommended,
    configPrettier,

    {
        files: ["**/*.js"],
        ignores: ["node_modules/", "uploads/", "logs/", "public/vendor/"],

        languageOptions: {
            ecmaVersion: "latest",
            sourceType: "module",
            globals: {
                console: "readonly",
                process: "readonly",
                __dirname: "readonly",
                module: "readonly",
                require: "readonly",
                setTimeout: "readonly",
                fetch: "readonly",
                FormData: "readonly",
            },
        },

        plugins: {
            import: pluginImport,
            prettier: pluginPrettier,
        },

        rules: {
            quotes: ["warn", "double"],
            semi: ["warn", "always"],
            "comma-dangle": ["warn", "only-multiline"],
            eqeqeq: ["error", "always"],
            "no-var": "error",
            "prefer-const": "warn",
            "no-console": "off",
            "no-unused-vars": ["warn", { argsIgnorePattern: "^_" }],
            "no-multiple-empty-lines": ["warn", { max: 1 }],
            "spaced-comment": ["warn", "always"],
            "object-curly-spacing": ["warn", "always"],
            "array-bracket-spacing": ["warn", "never"],
            "arrow-spacing": ["warn", { before: true, after: true }],
            "import/no-unresolved": "error",
            "prettier/prettier": "warn",
        },
    },

    {
        files: ["public/**/*.js"],
        languageOptions: {
            globals: {
                window: "readonly",
                document: "readonly",
                localStorage: "readonly",
                console: "readonly",
                setTimeout: "readonly",
                fetch: "readonly",
                FormData: "readonly",
            },
        },
    },
];
