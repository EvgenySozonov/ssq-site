// Storybook 8.6.19 (@storybook/html-vite). Превью питается прод-файлами сайта:
// ../../www/styles/{tokens,app}.css — истина одна, сниппеты не дублируют стили.
import { resolve } from "node:path";

const repoRoot = resolve(process.cwd(), "..");

export default {
  stories: ["../components/**/*.stories.js"],
  addons: [],
  framework: { name: "@storybook/html-vite", options: {} },
  viteFinal: async (config) => {
    // Сниппеты живут за пределами project root сторибука → разрешаем доступ к корню репо.
    config.server = config.server ?? {};
    config.server.fs = {
      ...(config.server.fs || {}),
      allow: [...(config.server.fs?.allow || []), repoRoot],
    };
    return config;
  },
};
