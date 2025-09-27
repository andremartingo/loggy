const { app, BrowserWindow } = require('electron');
const path = require('path');
const fs = require('fs');

let mainWindow: any;

function createWindow(): void {
  mainWindow = new BrowserWindow({
    width: 900,
    height: 600,
    webPreferences: {
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js') // safe bridge
    }
  });

  mainWindow.loadFile('index.html');
  
  // Watch for changes to HTML files and reload
  const watchPath = path.join(__dirname, '..');
  fs.watch(watchPath, { recursive: true }, (eventType: string, filename: string) => {
    if (filename && (filename.endsWith('.html') || filename.endsWith('.css') || filename.endsWith('.js'))) {
      console.log(`File changed: ${filename}, reloading...`);
      mainWindow.reload();
    }
  });
}

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

