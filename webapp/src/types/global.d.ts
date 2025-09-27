// Global type definitions for the Electron app

interface AppInfo {
  name: string;
  version: string;
}

declare global {
  interface Window {
    appInfo: AppInfo;
  }
}

export {};

