import { contextBridge, ipcRenderer } from 'electron';

contextBridge.exposeInMainWorld('electronAPI', {
  getComponents: () => ipcRenderer.invoke('components:getAll'),
  createComponent: (data: any) => ipcRenderer.invoke('components:create', data),
  updateComponent: (id: string, data: any) => ipcRenderer.invoke('components:update', id, data),
  deleteComponent: (id: string) => ipcRenderer.invoke('components:delete', id),

  getCategories: () => ipcRenderer.invoke('categories:getAll'),
  createCategory: (data: any) => ipcRenderer.invoke('categories:create', data),
  getCategoryTree: () => ipcRenderer.invoke('categories:getTree'),
});