const $=id=>document.getElementById(id);
const menu=$('menu'),nav=$('nav');
function toggle(open){
  menu.setAttribute('aria-expanded',String(open));
  nav.classList.toggle('open',open);
}
menu.onclick=()=>toggle(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&nav.classList.contains('open')){toggle(false);menu.focus()}
});
window.addEventListener('pageshow',()=>toggle(false));
const form=$('inquiry');
if(form){
  const note=$('note');
  const email='shubh123445@gmail.com';
  function fields(){
    const values=Object.fromEntries(new FormData(form));
    for(const key of Object.keys(values)){
      const field=form.elements.namedItem(key);
      values[key]=values[key].trim();
      field.setCustomValidity(values[key]?'':'Please fill in this field.');
      field.oninput=()=>field.setCustomValidity('');
    }
    if(!form.reportValidity())return;
    return {subject:values.subject,body:values.message+'\n\n'+values.name+'\n'+values.email};
  }
  form.onsubmit=e=>{
    e.preventDefault();
    const data=fields();if(!data)return;
    note.textContent='Finish sending in your email app. If it didn’t open, copy your message and email '+email+'.';
    location.href='mailto:'+email+'?subject='+encodeURIComponent(data.subject)+'&body='+encodeURIComponent(data.body);
  };
  $('copy').onclick=async()=>{
    const data=fields();if(!data)return;
    const draft='To: '+email+'\nSubject: '+data.subject+'\n\n'+data.body;
    try{
      await navigator.clipboard.writeText(draft);
      note.textContent='Copied. Paste the details into your email app to send the message.';
    }catch{
      note.textContent='Select and copy your draft below.';
      const box=document.createElement('textarea');
      box.readOnly=true;box.value=draft;box.rows=6;box.setAttribute('aria-label','Email draft');note.append(box);box.select();
    }
  };
}
if($('units')){
const periods=document.querySelectorAll('[data-days]');
function forecast(){
  const stock=Number($('units').value);
  const days=Number(document.querySelector('[data-days][aria-pressed=true]').dataset.days);
  const demand=Math.ceil(185*days/28),order=Math.max(0,demand+12-stock);
  $('quantity').textContent=stock;
  $('forecast').textContent=demand+' units';
  $('order').textContent=order+(order===1?' unit':' units');
}
periods.forEach(p=>p.onclick=()=>{
  periods.forEach(k=>k.setAttribute('aria-pressed',String(k===p)));forecast();
});
$('units').oninput=forecast;
}
if($('advance')){
const states=[
  ['No payment created. Both bridges are offline.','Create offline payment'],
  ['Payment pending. Alice’s simulated phone holds one encrypted packet.','Relay packet'],
  ['Both bridges now hold a copy. Balances stay unchanged until upload.','Upload both copies'],
  ['One copy settled. The ledger rejected the duplicate, so Alice paid only once.','Retry upload'],
  ['Both retries were duplicates. The ledger and balances are unchanged.','Start again']
];
let stage=0;
function payment(s){
  stage=s;const settled=stage>=3;
  $('message').textContent=states[s][0];$('advance').textContent=states[s][1];
  $('count').textContent=settled?1:0;
  $('alice').textContent=settled?'₹4,500':'₹5,000';$('bob').textContent=settled?'₹1,500':'₹1,000';
}
$('advance').onclick=()=>payment((stage+1)%states.length);
$('reset').onclick=()=>payment(0);
payment(0);
}
