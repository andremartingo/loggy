const { contextBridge } = require('electron');

contextBridge.exposeInMainWorld('appInfo', {
  name: 'My Electron App',
  version: '1.0.0'
});