const { contextBridge } = require('electron');
const { readFile } = require('fs/promises');
const { join } = require('path');

contextBridge.exposeInMainWorld('components', {
  load: async (relPath) => {
    try {
      const absPath = join(__dirname, relPath);
      const html = await readFile(absPath, 'utf8');
      return html;
    } catch (error) {
      return `<div class="error">Помилка завантаження: ${relPath}</div>`;
    }
  }
});