const {contextBridge,ipcRenderer}=require('electron');
contextBridge.exposeInMainWorld('appBridge',{
 loadData:()=>ipcRenderer.sendSync('load-data-sync'),
 autosave:(payload)=>ipcRenderer.send('autosave',payload),
 exportXlsx:(data)=>ipcRenderer.invoke('export-xlsx',data),
 parseExcel:(buffer)=>ipcRenderer.invoke('parse-excel',buffer),
 checkForUpdates:()=>ipcRenderer.invoke('update-check'),
 downloadUpdate:()=>ipcRenderer.invoke('update-download'),
 installUpdate:()=>ipcRenderer.invoke('update-install'),
 onUpdateState:(callback)=>ipcRenderer.on('update-state',(_event,state)=>callback(state))
});
