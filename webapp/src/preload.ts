import { contextBridge } from 'electron';

// Define the interface for the exposed API
interface AppInfo {
  name: string;
  version: string;
}

// Expose the API to the renderer process
contextBridge.exposeInMainWorld('appInfo', {
  name: 'My Electron App',
  version: '1.0.0'
} as AppInfo);

