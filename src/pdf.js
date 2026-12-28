// claude.ai 페이지 안에서는 인쇄 창이 막혀 있어, 쪽마다 그림으로 그려 PDF를 직접 만듭니다
// 내려받은 HTML 파일로 열었을 때는 이 코드를 쓰지 않고 브라우저 인쇄 창을 엽니다
const pdfScale=()=>st.V?3:2;
async function pageJpeg(el,css){
  const PDF_SCALE=pdfScale(),W=el.offsetWidth,H=el.offsetHeight,c=el.cloneNode(true),box=document.createElement('div');
  c.style.margin='0';
  box.setAttribute('xmlns','http://www.w3.org/1999/xhtml');
  box.style.cssText=`width:${W}px;font-family:PG,'Noto Sans KR',sans-serif;color:#0e1a3a;word-break:keep-all;overflow-wrap:break-word;line-height:normal`;
  box.append(c);
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${W*PDF_SCALE}" height="${H*PDF_SCALE}" viewBox="0 0 ${W} ${H}"><foreignObject width="${W}" height="${H}"><style xmlns="http://www.w3.org/1999/xhtml"><![CDATA[${css}]]></style>${new XMLSerializer().serializeToString(box)}</foreignObject></svg>`;
  const im=new Image();im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);await im.decode();
  const cv=document.createElement('canvas');cv.width=W*PDF_SCALE;cv.height=H*PDF_SCALE;
  const x=cv.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,cv.width,cv.height);x.drawImage(im,0,0);
  const b=await new Promise(r=>cv.toBlob(r,'image/jpeg',.92));
  return {w:cv.width,h:cv.height,b};
}
// JPEG 여러 장을 한 PDF로 묶습니다 (pw, ph: 쪽 크기, 포인트)
function jpegsToPdf(list,pw,ph){
  const out=[],off=[];let n=0;
  const put=s=>{const b=s instanceof Blob?s:new Blob([s]);out.push(b);n+=b.size};
  const obj=(i,...a)=>{off[i]=n;put(`${i} 0 obj\n`);a.forEach(put);put('\nendobj\n')};
  put('%PDF-1.4\n');
  obj(1,'<</Type/Catalog/Pages 2 0 R>>');
  obj(2,`<</Type/Pages/Count ${list.length}/Kids[${list.map((_,i)=>`${3+i*3} 0 R`).join(' ')}]>>`);
  list.forEach((p,i)=>{const k=3+i*3,cmd=`q ${pw} 0 0 ${ph} 0 0 cm /I Do Q`;
    obj(k,`<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${pw} ${ph}]/Resources<</XObject<</I ${k+2} 0 R>>>>/Contents ${k+1} 0 R>>`);
    obj(k+1,`<</Length ${cmd.length}>>stream\n${cmd}\nendstream`);
    obj(k+2,`<</Type/XObject/Subtype/Image/Width ${p.w}/Height ${p.h}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${p.b.size}>>stream\n`,p.b,'\nendstream')});
  const x=n,N=off.length;
  put(`xref\n0 ${N}\n0000000000 65535 f \n${off.slice(1).map(o=>String(o).padStart(10,'0')+' 00000 n \n').join('')}trailer\n<</Size ${N}/Root 1 0 R>>\nstartxref\n${x}\n%%EOF`);
  return new Blob(out,{type:'application/pdf'});
}
async function savePdf(){
  const go=$('go'),msg=$('msg'),deck=$('deck'),label=go.textContent,z=deck.style.zoom;
  const lock=on=>document.querySelectorAll('#bar button,#bar input').forEach(e=>e.disabled=on);
  lock(true);msg.classList.remove('warn');
  try{
    const dl=await claude.use('downloads');
    if(!dl)throw {code:'unavailable'};
    await document.fonts.ready;deck.style.zoom=1;
    const css=[...document.querySelectorAll('style')].map(s=>s.textContent).join('\n'),els=[...deck.children],list=[];
    for(const e of els){list.push(await pageJpeg(e,css));go.textContent=`${list.length} / ${els.length}쪽`;msg.textContent='PDF를 만들고 있습니다. 잠시만 기다려 주세요.'}
    const pdf=st.V?jpegsToPdf(list,595.28,841.89):jpegsToPdf(list,1080,607.5);
    msg.textContent='저장할지 묻는 창이 뜨면 저장을 눌러 주세요.';
    await dl.save({filename:document.title+'.pdf',data:pdf});
    msg.textContent='PDF를 저장했습니다. 내려받은 파일을 확인해 주세요.';
  }catch(e){
    msg.classList.add('warn');
    msg.textContent=e&&e.code==='declined'?'저장을 취소했습니다. 다시 누르시면 저장할 수 있습니다.':'이 화면에서는 PDF를 저장하지 못했습니다. 크롬에서 이 페이지를 열어 다시 눌러 주세요.';
    if(!(e&&e.code))console.error(e);
  }finally{deck.style.zoom=z;go.textContent=label;lock(false)}
}
