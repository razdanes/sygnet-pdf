// Kopiuje biblioteki z node_modules do src/vendor, aby program działał offline.
const fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..'),out=path.join(root,'src','vendor');
fs.mkdirSync(out,{recursive:true});
const m=(...p)=>path.join(root,'node_modules',...p);
[[m('pdfjs-dist','build','pdf.min.js'),'pdf.min.js'],
 [m('pdfjs-dist','build','pdf.worker.min.js'),'pdf.worker.min.js'],
 [m('pdf-lib','dist','pdf-lib.min.js'),'pdf-lib.min.js'],
 [m('@pdf-lib','fontkit','dist','fontkit.umd.min.js'),'fontkit.umd.min.js'],
 [m('pdfmake','build','vfs_fonts.js'),'vfs_fonts.js']
].forEach(([a,b])=>fs.copyFileSync(a,path.join(out,b)));
console.log('Biblioteki skopiowane do src/vendor');
