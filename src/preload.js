const {contextBridge,ipcRenderer}=require('electron');
contextBridge.exposeInMainWorld('sygnetDesktop',{
  save:(name,data)=>ipcRenderer.invoke('save',name,data),
  onOpen:cb=>ipcRenderer.on('open-file',(e,name,data)=>cb(name,data))
});
