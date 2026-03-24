// This is common JS, which doesn't support import/export, so we use require
const { app, BrowserWindow } = require("electron");

let mainWindow;
function createMainWindow() {
  mainWindow = new BrowserWindow({
    title: "Image Shrink",
    height: 600,
    width: 500,
  });
  mainWindow.loadFile("./app/index.html");
}

app.on("ready", createMainWindow);
