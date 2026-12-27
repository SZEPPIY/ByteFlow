const GB=2**30, C='C:\\', D='D:\\';
const data={Root:C,Disks:[{Root:C,Total:237.29*GB,Free:38.72*GB},{Root:D,Total:931.51*GB,Free:622.43*GB}],Settings:{Days:7,Min:100,Still:false},When:'21:52',Revision:1,History:[]};
let removed=new Set(),pending;
function samples(){
 const a='Users\\Bálint\\AppData\\';
 data.Sources=data.Root!==C?[]:[
 ['graphics','NVIDIA DirectX',a+'Local\\NVIDIA\\DXCache',7.24,268],
 ['graphics','DirectX',a+'Local\\D3DSCache',1.18,54],
 ['temp','Windows Temp · .tmp',a+'Local\\Temp',5.36,416],
 ['browser','Google Chrome',a+'Local\\Google\\Chrome\\User Data\\Default\\Cache\\Cache_Data',2.76,389],
 ['browser','Microsoft Edge',a+'Local\\Microsoft\\Edge\\User Data\\Default\\Cache\\Cache_Data',.42,84],
 ['apps','Discord',a+'Roaming\\discord\\Cache\\Cache_Data',2.12,146],
 ['dev','Node.js · npm',a+'Local\\npm-cache\\_cacache',1.22,125]
 ].filter(x=>!removed.has(x[1])).map(([Kind,Name,path,s,n])=>({Kind,Name,Path:C+path,Size:s*GB*(7/data.Settings.Days),Count:Math.ceil(n*7/data.Settings.Days)}));
}
samples();
function sampleTree(r){
 let d=data.Deep,p=data.Root;
 if(r.List==='crumb')p=d.Crumbs.slice(0,r.Index+1).join('\\').replace('\\\\','\\');
 if(r.List==='dir')p=d.Dirs[r.Index].Path;
 if(r.List==='parent')p=d.Path.slice(0,d.Path.lastIndexOf('\\'))+(d.Path.lastIndexOf('\\')===2?'\\':'');
 if(r.List==='here')p=d.Path;
 let base=p.endsWith('\\')?p:p+'\\';
 let folders=p===C?[['Users',80.63],['Windows',35.46],['$WINDOWS.~BT',18.87],['Program Files (x86)',17.47],['Program Files',12.69],['ProgramData',11.93]]:p===D?[['Játékok',220],['Videók',75]]:p===C+'Users'?[['Bálint',80.63]]:p===C+'Users\\Bálint'?[['AppData',41.16],['Downloads',16.32],['Videos',11.47],['Documents',8.49]]:[];
 let files=p===C?[['pagefile.sys',11],['hiberfil.sys',7],['Users\\Bálint\\Videos\\Balaton.mp4',4.8],['Users\\Bálint\\Downloads\\archivum.zip',3.65],['Users\\Bálint\\AppData\\Local\\Temp\\tempfile.tmp',.62]]:[['minta.dat',2.2],['teszt.zip',1.21],['videó.mp4',.51]];
 let item=([x,n])=>({Level:['Windows','pagefile.sys','hiberfil.sys','Program Files','Program Files (x86)','ProgramData','Users'].includes(x)?'system':x==='$WINDOWS.~BT'?'update':'normal',Path:base+x,Size:n*GB,Date:'2026. 11. 03.'});
 let Dirs=folders.map(item),Files=files.map(item).filter(x=>x.Size>=data.Settings.Min*2**20);
 data.Deep={Path:p,Crumbs:[data.Root,...p.slice(3).split('\\').filter(Boolean)],Count:folders.length?120482:files.length,Size:p===data.Root?data.Disks.find(d=>d.Root===p).Total-data.Disks.find(d=>d.Root===p).Free:sum(Dirs)||sum(files.map(item)),Skipped:folders.length?14:0,Files,Dirs}
}
async function mock(_,r){
 const response=()=>({Data:structuredClone(data)});
 if(r.Action==='status'){
  if(pending){
   if(Date.now()-pending.at<830)return {Busy:pending.job,Progress:Math.floor((Date.now()-pending.at)*1.47)};
   pending.work();pending=null
  }return response()
 }
 if(r.Action==='stop'){pending=null;data.Notice='Elemzés leállítva.';return}
 if(r.Action==='open'){toast('Az EXE itt nyitja meg a Windows Fájlkezelőt.');return}
 if(r.Action==='preview'){
  let s=data.Sources[r.Index];return Array.from({length:Math.min(50,s.Count-r.Page*50)},(_,i)=>({Path:s.Path+'\\minta_'+(i+r.Page*50+1)+(s.Kind==='temp'?'.tmp':'.cache'),Size:s.Size/s.Count,Date:'2026. 11. 12.'}))
 }
 data.Notice='';
 if(r.Action==='settings'){
  if(data.Settings.Min!==r.Settings.Min)data.Deep=null;
  if(data.Settings.Days!==r.Settings.Days){data.Sources=[];data.When=''}
  data.Settings=r.Settings;return response()
 }
 pending={job:r.Action,at:Date.now(),work(){
  if(r.Action==='quick'){
   if(r.Root!==data.Root)data.Deep=null;
   data.Root=r.Root;samples();data.When=new Date().toTimeString().slice(0,5)
  }else if(r.Action==='deep')sampleTree(r);
  else if(r.Action==='clean'){
   let rows=r.Pick.map(i=>data.Sources[i]);rows.forEach(x=>removed.add(x.Name));
   data.Last={Delta:sum(rows),Size:sum(rows),Count:sum(rows,'Count'),Failed:0,Date:new Date().toLocaleString('hu-HU'),Drive:data.Root};
   data.Disks[0].Free+=data.Last.Size;data.History.unshift(data.Last);data.Deep=null;data.Sources=[];data.When=''
  }
 }};
 return {Busy:r.Action,Progress:0}
}
