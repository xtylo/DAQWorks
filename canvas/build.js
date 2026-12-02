const fs=require('fs');
const blobs={e43b1c5ae56c815ef4bba211f0e3353d:'logo-white.png',c2479ad2ac95d45dd2d6b6e213bcb7df:'logo-black.png','7bf51d41ee85f192c21cfc5ccb79b692':'casa.jpg','05750601ecd8dc2b88ee8798f78795fb':'kidool.jpg','5c2bec211c6ae39f591c388fec63a7fe':'aereo.jpg','420f57d9c917272f7327ec27d7287e3f':'civil.jpg',f461d2c3a06cf7ee04215adb58362320:'tanque.jpg','7db8cd8f318462508565cf9d4e318ab4':'estructura.jpg','90e165bb73a87c986dfc209dd1369826':'nave.jpg',a2957d737cfc90e189440d6938f1ce1d:'cancha.jpg','83d9879c976ec202b933450bfe182b83':'residencial.jpg',a35c097ba1c931d31e61d5de09ab3b36:'colado.jpg'};
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const get=(scope,p)=>p.trim().split('.').reduce((o,k)=>o==null?o:o[k],scope);
function render(t,scope){
  let out='',i=0;
  while(true){
    const s=t.indexOf('<sc-for',i); if(s<0){out+=t.slice(i);break;}
    out+=t.slice(i,s);
    const tagEnd=t.indexOf('>',s); const tag=t.slice(s,tagEnd+1);
    let depth=1,j=tagEnd+1;
    while(depth){const o=t.indexOf('<sc-for',j),c=t.indexOf('</sc-for>',j); if(o>=0&&o<c){depth++;j=o+7;}else{depth--;j=c+9;}}
    const body=t.slice(tagEnd+1,j-9);
    const list=get(scope,tag.match(/list="\{\{(.*?)\}\}"/)[1]), as=tag.match(/as="(.*?)"/)[1];
    out+=list.map((it,idx)=>render(body,{...scope,[as]:it,$index:idx})).join('');
    i=j;
  }
  return out.replace(/\{\{(.*?)\}\}/g,(m,p)=>esc(get(scope,p)));
}
const scripts={Sitio:['../assets/js/contacto.js']};
for(const [src,dst] of [['Main','a-obra-negra'],['Plano','b-plano'],['Sitio','c-en-sitio']]){
  const h=fs.readFileSync(`canvas/${src}.dc.html`,'utf8');
  const title=h.match(/<title>(.*?)<\/title>/)[1];
  const helmet=h.match(/<helmet>([\s\S]*?)<\/helmet>/)[1].trim();
  const body=h.match(/<\/helmet>([\s\S]*?)<\/x-dc>/)[1].trim();
  const js=h.match(/data-dc-script[^>]*>([\s\S]*?)<\/script>/)[1];
  const C=new Function('DCLogic',js+';return Component;')(class{});
  const c=new C(); c.props={};
  let html=render(body,c.renderVals()).replace(/\/_blob\/([0-9a-f]+)/g,(m,id)=>'../assets/img/'+blobs[id]);
  if(/\{\{|sc-for|_blob/.test(html)) throw new Error('leftover in '+src);
  if(src==='Sitio'){
    const homeHtml=html.split('../assets/').join('assets/');
    const homeHead=[
      '<title>DAQ Arquitectura | Diseño y construcción en Hermosillo, Sonora</title>',
      '<meta name="description" content="Diseño, planeación, construcción y entrega. Obra civil, estructuras, instalaciones y proyectos llave en mano para los sectores comercial, industrial, residencial y urbanismo en Hermosillo, Sonora.">',
      '<link rel="canonical" href="https://daqworks.mx/">',
      '<meta property="og:type" content="website">',
      '<meta property="og:locale" content="es_MX">',
      '<meta property="og:title" content="DAQ Arquitectura | Construimos confianza, entregamos resultados">',
      '<meta property="og:description" content="Diseño, planeación, construcción y entrega en Hermosillo, Sonora.">',
      '<meta property="og:url" content="https://daqworks.mx/">',
      '<meta property="og:image" content="https://daqworks.mx/assets/img/casa.jpg">',
      '<meta name="theme-color" content="#1B1C1E">',
      '<link rel="icon" type="image/png" href="assets/img/favicon.png">',
      '<link rel="apple-touch-icon" href="assets/img/apple-touch-icon.png">'
    ].join('\n');
    const homeScripts=(scripts[src]||[]).map(u=>`<script src="${u.split('../assets/').join('assets/')}" defer></script>\n`).join('');
    fs.writeFileSync('docs/index.html',`<!doctype html>\n<html lang="es">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n${homeHead}\n${helmet}\n<style>html{scroll-behavior:smooth}*{box-sizing:border-box}</style>\n</head>\n<body>\n${homeHtml}\n${homeScripts}</body>\n</html>\n`);
  }
  fs.writeFileSync(`docs/propuestas/${dst}.html`,`<!doctype html>\n<html lang="es">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>${title}</title>\n${helmet}\n<style>html{scroll-behavior:smooth}*{box-sizing:border-box}</style>\n</head>\n<body>\n${html}\n${(scripts[src]||[]).map(u=>`<script src="${u}" defer></script>\n`).join('')}</body>\n</html>\n`);
}
