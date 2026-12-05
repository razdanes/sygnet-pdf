const {app,BrowserWindow,ipcMain,dialog,shell}=require('electron');
const path=require('path'),fs=require('fs');
let win=null,pending=null;
const pdfArg=argv=>argv.slice(1).find(a=>/\.pdf$/i.test(a)&&fs.existsSync(a));
function send(p){if(!p||!win)return;fs.readFile(p,(e,d)=>{if(!e)win.webContents.send('open-file',path.basename(p),d)})}
function create(){
  win=new BrowserWindow({width:1200,height:850,minWidth:480,title:'Sygnet PDF',
    icon:path.join(__dirname,'../build/icon.png'),
    webPreferences:{preload:path.join(__dirname,'preload.js'),contextIsolation:true,nodeIntegration:false,sandbox:true}});
  win.setMenuBarVisibility(false);
  win.loadFile(path.join(__dirname,'index.html'));
  win.webContents.setWindowOpenHandler(({url})=>{shell.openExternal(url);return{action:'deny'}});
  win.webContents.once('did-finish-load',()=>{send(pending||pdfArg(process.argv));pending=null});
}
if(!app.requestSingleInstanceLock()){app.quit()}else{
  app.on('second-instance',(e,argv)=>{if(win){if(win.isMinimized())win.restore();win.focus();send(pdfArg(argv))}});
  app.on('open-file',(e,p)=>{e.preventDefault();if(win)send(p);else pending=p});
  app.whenReady().then(create);
  app.on('window-all-closed',()=>{if(process.platform!=='darwin')app.quit()});
  app.on('activate',()=>{if(!BrowserWindow.getAllWindows().length)create()});
}
ipcMain.handle('save',async(e,name,data)=>{
  const r=await dialog.showSaveDialog(win,{defaultPath:name,filters:[{name:'PDF',extensions:['pdf']}]});
  if(r.canceled||!r.filePath)return false;
  await fs.promises.writeFile(r.filePath,Buffer.from(data));return true;
});
