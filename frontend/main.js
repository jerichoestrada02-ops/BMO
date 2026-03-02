const { app, BrowserWindow } = require('electron');
const path = require('path');

let bmoWindow;

function createWindow() {
  bmoWindow = new BrowserWindow({
    width: 200,
    height: 300,
    transparent: true,
    frame: false,
    alwaysOnTop: true,
    resizable: true,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
    },
  });

  bmoWindow.loadFile(path.join(__dirname, 'index.html'));

  // Optional: click-through (later)
  // bmoWindow.setIgnoreMouseEvents(true);
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});