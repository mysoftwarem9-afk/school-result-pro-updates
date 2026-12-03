const {app, BrowserWindow, ipcMain, dialog} = require('electron');
const path = require('path');
const fs = require('fs');
const ExcelJS = require('exceljs');
const XLSX = require('xlsx');
const { autoUpdater } = require('electron-updater');
const updateConfig = require('./update-config.json');
let win;
let lastBackupAt=0;
let updateState = { status: 'idle', message: 'Update check not started' };
const dataFile = () => path.join(app.getPath('userData'), 'school-result-data.json');
function atomicSave(payload) {
  const target=dataFile(), dir=path.dirname(target), tmp=target+'.tmp';
  fs.mkdirSync(dir,{recursive:true});
  if (fs.existsSync(target) && Date.now()-lastBackupAt>5*60*1000) {
    const backupDir=path.join(dir,'backups'); fs.mkdirSync(backupDir,{recursive:true});
    const backup=path.join(backupDir,'backup-'+new Date().toISOString().replace(/[:.]/g,'-')+'.json');
    try { fs.copyFileSync(target,backup); lastBackupAt=Date.now(); const files=fs.readdirSync(backupDir).sort(); while(files.length>20){const f=files.shift();fs.unlinkSync(path.join(backupDir,f));} } catch(e) {}
  }
  fs.writeFileSync(tmp,payload,{encoding:'utf8',flag:'w'}); fs.renameSync(tmp,target);
}
function sendUpdateState(){ if(win && !win.isDestroyed()) win.webContents.send('update-state', updateState); }
function setupAutoUpdater(){
  autoUpdater.autoDownload = false;
  autoUpdater.autoInstallOnAppQuit = true;
  autoUpdater.on('checking-for-update',()=>{updateState={status:'checking',message:'Checking for updates…'};sendUpdateState()});
  autoUpdater.on('update-available',info=>{updateState={status:'available',message:`Version ${info.version} is available`,version:info.version};sendUpdateState()});
  autoUpdater.on('update-not-available',()=>{updateState={status:'current',message:'You are using the latest version'};sendUpdateState()});
  autoUpdater.on('download-progress',p=>{updateState={status:'downloading',message:`Downloading update: ${Math.round(p.percent)}%`,percent:Math.round(p.percent)};sendUpdateState()});
  autoUpdater.on('update-downloaded',info=>{updateState={status:'downloaded',message:`Version ${info.version} is ready to install`,version:info.version};sendUpdateState()});
  autoUpdater.on('error',err=>{updateState={status:'error',message:`Update check failed: ${err.message}`};sendUpdateState()});
  // electron-builder writes app-update.yml from package.json build.publish.
  // Public GitHub Releases are used as the update source; no generic placeholder URL.

}
function createWindow(){
  win=new BrowserWindow({width:1440,height:930,minWidth:1050,minHeight:700,backgroundColor:'#f3f6fb',title:'School Result Pro',webPreferences:{preload:path.join(__dirname,'preload.js'),contextIsolation:true,nodeIntegration:false,sandbox:true}});
  win.loadFile(path.join(__dirname,'index.html')).then(()=>sendUpdateState());
}
app.whenReady().then(()=>{setupAutoUpdater();ipcMain.handle('update-check',async()=>{if(!app.isPackaged)return {status:'dev',message:'Updates are checked in the installed Windows version.'};try{await autoUpdater.checkForUpdates();return {status:'checking'};}catch(e){return {status:'error',message:e.message}}});ipcMain.handle('update-download',async()=>{try{await autoUpdater.downloadUpdate();return {status:'downloading'};}catch(e){return {status:'error',message:e.message}}});ipcMain.handle('update-install',()=>{autoUpdater.quitAndInstall();return {status:'installing'}});ipcMain.handle('parse-excel',(_e,buffer)=>{const wb=XLSX.read(Buffer.from(buffer),{type:'buffer'});const ws=wb.Sheets[wb.SheetNames[0]];return XLSX.utils.sheet_to_json(ws,{defval:''})});
ipcMain.on('load-data-sync',(event)=>{try{event.returnValue=fs.existsSync(dataFile())?fs.readFileSync(dataFile(),'utf8'):null}catch(e){event.returnValue=null}});ipcMain.on('autosave',(_e,payload)=>{try{atomicSave(payload)}catch(e){console.error('Autosave failed',e)}});
ipcMain.handle('export-xlsx',async(_e,{name,rows,title})=>{
 const result=await dialog.showSaveDialog(win,{defaultPath:name,filters:[{name:'Excel Workbook',extensions:['xlsx']}]}); if(result.canceled||!result.filePath)return {canceled:true};
 const wb=new ExcelJS.Workbook();wb.creator='School Result Pro';wb.created=new Date();const ws=wb.addWorksheet(title||'Result',{views:[{state:'frozen',ySplit:2}],pageSetup:{paperSize:9,orientation:'landscape',fitToPage:true,fitToWidth:1,fitToHeight:0,margins:{left:0.25,right:0.25,top:0.5,bottom:0.5,header:0.2,footer:0.2}}});
 ws.addRow([title||'SCHOOL RESULT']);rows.forEach((r)=>ws.addRow(r));
 const lastCol=Math.max(1,ws.columnCount);ws.mergeCells(1,1,1,lastCol);const titleCell=ws.getCell(1,1);titleCell.value=title||'SCHOOL RESULT';titleCell.font={name:'Aptos Display',size:17,bold:true,color:{argb:'FFFFFFFF'}};titleCell.fill={type:'pattern',pattern:'solid',fgColor:{argb:'FF142B52'}};titleCell.alignment={horizontal:'center',vertical:'middle'};ws.getRow(1).height=32;
 const meta=ws.getRow(2);meta.eachCell(c=>{c.font={name:'Aptos',size:10,bold:true,color:{argb:'FF20385F'}};c.fill={type:'pattern',pattern:'solid',fgColor:{argb:'FFDCE7F7'}};c.alignment={vertical:'middle',wrapText:true}});meta.height=28;
 const isSubjectReport=(title||'')==='Subject-wise Marks Report';const headerRow=3;const subHeaderRow=isSubjectReport?4:null;if(isSubjectReport){ws.mergeCells('A3:A4');ws.mergeCells('B3:B4');ws.mergeCells('C3:C4');ws.mergeCells('D3:F3');ws.mergeCells('G3:I3');ws.mergeCells('J3:L3');ws.mergeCells('M3:M4');ws.getRow(3).height=24;ws.getRow(4).height=34;}const styleHeader=(row)=>ws.getRow(row).eachCell(c=>{c.font={bold:true,color:{argb:'FFFFFFFF'},size:10};c.fill={type:'pattern',pattern:'solid',fgColor:{argb:'FF2856A5'}};c.alignment={horizontal:'center',vertical:'middle',wrapText:true};c.border={bottom:{style:'medium',color:{argb:'FFD5A63C'}}}});styleHeader(headerRow);if(subHeaderRow)styleHeader(subHeaderRow);
 for(let r=(isSubjectReport?5:headerRow+1);r<=ws.rowCount;r++){const row=ws.getRow(r);row.eachCell(c=>{c.font={name:'Aptos',size:10,color:{argb:'FF1C2B42'}};c.alignment={vertical:'middle',horizontal:'center'};c.border={bottom:{style:'hair',color:{argb:'FFDCE3EF'}}};if(r%2===0)c.fill={type:'pattern',pattern:'solid',fgColor:{argb:'FFF3F6FB'}};const v=String(c.value??'').toUpperCase();if(v==='PASS'){c.font={bold:true,color:{argb:'FF087F70'}}}if(v==='FAIL'||v==='AB'){c.font={bold:true,color:{argb:'FFC62838'}}}});row.height=21;}
 ws.columns=Array.from({length:lastCol},(_,i)=>({width:isSubjectReport?(i===2?26:(i===0||i===1?12: i===12?16:19)): (i===2?26:Math.min(24,Math.max(12,...rows.map(r=>String(r[i]??'').length+2))))}));ws.autoFilter={from:{row:headerRow,column:1},to:{row:ws.rowCount,column:lastCol}};await wb.xlsx.writeFile(result.filePath);return {saved:true};
});createWindow();app.on('activate',()=>{if(BrowserWindow.getAllWindows().length===0)createWindow()}); if(app.isPackaged) setTimeout(()=>autoUpdater.checkForUpdates().catch(()=>{}),5000); });
// All edits are persisted immediately through the autosave IPC channel. Avoid executing JS in a closing/destroyed WebContents.
app.on('window-all-closed',()=>{if(process.platform!=='darwin')app.quit()});
