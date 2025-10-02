import { app, BrowserWindow, ipcMain } from 'electron';
import path from 'path';
import { fileURLToPath } from 'url';
import { DatabaseService } from './database/database-service.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

class ElectronApp {
  private mainWindow: BrowserWindow | null = null;
  private dbService: DatabaseService;

  constructor() {
    this.dbService = new DatabaseService();
    this.setupApp();
  }

  private setupApp() {
    app.whenReady().then(() => {
      this.createWindow();
      this.setupIPC();
    });

    app.on('window-all-closed', () => {
      if (process.platform !== 'darwin') {
        app.quit();
      }
    });

    app.on('activate', () => {
      if (BrowserWindow.getAllWindows().length === 0) {
        this.createWindow();
      }
    });
  }

  private createWindow() {
    this.mainWindow = new BrowserWindow({
      width: 1200,
      height: 800,
      webPreferences: {
        nodeIntegration: false,
        contextIsolation: true,
        preload: path.join(__dirname, 'preload.js')
      }
    });

    if (process.env.NODE_ENV === 'development') {
      this.mainWindow.loadURL('http://localhost:3000');
      this.mainWindow.webContents.openDevTools();
    } else {
      this.mainWindow.loadFile(path.join(__dirname, '../renderer/index.html'));
    }
  }

  private setupIPC() {
    ipcMain.handle('components:getAll', () => this.dbService.getComponents());
    ipcMain.handle('components:create', (_, data) => this.dbService.createComponent(data));
    ipcMain.handle('components:update', (_, id, data) => this.dbService.updateComponent(id, data));
    ipcMain.handle('components:delete', (_, id) => this.dbService.deleteComponent(id));

    ipcMain.handle('categories:getAll', () => this.dbService.getCategories());
    ipcMain.handle('categories:create', (_, data) => this.dbService.createCategory(data));
    ipcMain.handle('categories:getTree', () => this.dbService.getCategoryTree());
  }
}

new ElectronApp();