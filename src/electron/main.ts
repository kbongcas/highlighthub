import { app, BrowserWindow } from "electron";
import path from "path";
import { isDev } from "./utils.js";

const REACT_INDEX_FILE_PATH = "./dist-react/index.html";

app.on("ready", () => {
  const mainWindow = new BrowserWindow({});

  if (isDev()) {
    mainWindow.loadURL("http://localhost:5123");
  } else {
    mainWindow.loadFile(path.join(app.getAppPath(), REACT_INDEX_FILE_PATH));
  }
});
