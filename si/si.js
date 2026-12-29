/* dùng chung cho si.html và qlsi.html */
const thread=o=>{let s={};try{s=JSON.parse(o.si)||{}}catch(e){}return(s.msg||[]).map(m=>`<div class="msg ${m.by==='shop'?'shop':''}"><small>${m.by==='shop'?'Shop':'Khách'}, ${new Date(m.t).toLocaleString('vi-VN')}</small><br>${esc(m.text)}${m.img?`<a href="${esc(m.img)}" target="_blank" rel="noopener"><img src="${esc(m.img)}" alt="Ảnh mẫu"></a>`:''}</div>`).join('')+(s.ok?'<p><b>Khách đã duyệt mẫu</b></p>':'')};
async function upload(file){if(!file)return'';const b=await createImageBitmap(file),k=Math.min(1,1200/Math.max(b.width,b.height)),c=document.createElement('canvas');c.width=b.width*k;c.height=b.height*k;c.getContext('2d').drawImage(b,0,0,c.width,c.height);return(await api('siUpload',{data:c.toDataURL('image/jpeg',.8).split(',')[1]})).url}
const EP='https://script.google.com/macros/s/AKfycbwFIDdBZVlJTx6oISWAQ2s0NnXZeV0HSbR9mYy11xSe9hcRXCywsB32A4QXcSFooe7uaw/exec';
const getTk=()=>{try{return JSON.parse(localStorage.getItem('tk'))||''}catch(e){return''}};
const logout=()=>{localStorage.removeItem('tk');location.replace('dangnhap.html')};
const home=u=>u.role==='customer'?(u.kind==='si'?'index.html':'../index.html'):(['admin','manager','sales'].includes(u.role)?'quanly.html':'../index.html');
const call=async(action,d)=>{const j=await(await fetch(EP,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({action,...d})})).json();if(!j.ok)throw new Error(j.error);return j};
const loai=o=>{let it=[];try{it=JSON.parse(o.items)}catch(e){}return it.some(i=>!i.sku)?'Sỉ đặt riêng':o.si||String(o.note).startsWith('[Đơn sỉ')?'Sỉ có sẵn':o.seller||o.address==='Bán tại quầy'?'Tại quầy':'Lẻ online'};
const xuly=o=>{if(['Đã hủy','Trả hàng/hoàn tiền','Đã hoàn thành'].includes(o.status))return'Không cần xử lý';const paid=o.payStatus==='Đã thanh toán';
 if(o.status==='Chờ xác nhận')return loai(o)==='Sỉ đặt riêng'?'Báo giá, phí ship, gửi mẫu rồi xác nhận':loai(o)==='Sỉ có sẵn'?'Điền phí ship rồi xác nhận':'Kiểm tra và xác nhận';
 if(!paid&&o.proof)return'Kiểm tra ảnh chuyển khoản';if(o.status==='Đã giao hàng')return paid?'Chuyển sang hoàn thành':'Thu tiền';return paid?'Chuẩn bị và giao hàng':'Theo dõi thanh toán, giao hàng'};
