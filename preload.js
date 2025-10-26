// preload.js
const { contextBridge } = require('electron');

// Передаємо безпечні дані в рендер
contextBridge.exposeInMainWorld('env', {
  isElectron: true
});
