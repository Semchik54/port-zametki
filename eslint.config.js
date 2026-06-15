import js from "@eslint/js";
import globals from "globals";
import pluginReact from "eslint-plugin-react";
import { defineConfig } from "eslint/config";

export default defineConfig([
  { files: ["**/*.{js,mjs,cjs,jsx}"], 
    plugins: { js }, 
    extends: ["js/recommended"], 
     rules: {
      "no-unused-vars": "warn",
      "react/jsx-uses-vars": "warn"
    },
    languageOptions: { globals: {
        ...globals.browser, // Добавляем все стандартные браузерные глобальные переменные
        process: "readonly" // Разрешаем использование 'process' только для чтения
        } 
     },
      settings: {
      react: {
        version: "detect" // Автоматически определяет версию React из package.json
      }
    }
  },
    
    pluginReact.configs.flat.recommended,
]);
