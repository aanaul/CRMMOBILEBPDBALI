/* Presentation layer for the existing create flows. Fields, handlers and access checks stay owned by their modules. */
(function(){
const icons={person:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M20 8v6m-3-3h6"/>',bolt:'<path d="m13 2-9 12h7l-1 8 10-12h-7z"/>',check:'<path d="m5 12 4 4L19 6"/>',search:'<circle cx="10" cy="10" r="6"/><path d="m15 15 5 5"/>'};
function icon(name){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[name]+'</svg>'}
function el(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text)n.textContent=text;return n}
function hint(input,text){if(!input)return;const label=input.closest('label');if(!label||label.querySelector('.rf-help'))return;label.append(el('small','rf-help',text))}
function group(form,title,names){const first=names.map(n=>form.querySelector('[name="'+n+'"]')?.closest('label')).find(Boolean);if(!first)return;first.before(el('h3','rf-section',title))}
function decorate(kind){
const form=document.querySelector('#form');if(!form||form.classList.contains('rf-create'))return;
const config={lead:['Lead baru','Prospek CRM','Tambahkan calon nasabah atau entitas bisnis ke pipeline CRM.','Simpan Lead'],customer:['Buat Customer','Customer 360','Daftarkan nasabah perorangan atau badan usaha di CRM.','Simpan Customer'],opp:['Opportunity baru','Pipeline','Lengkapi peluang bisnis untuk Lead atau Customer yang terhubung.','Simpan Opportunity']}[kind];
form.classList.add('rf-create');form.dataset.createKind=kind;const head=form.querySelector('.modalhead'),actions=form.querySelector(':scope > .actions'),error=form.querySelector('#formerror');
const close=head.querySelector('button');head.replaceChildren();head.classList.add('rf-head');const mark=el('span','rf-mark');mark.innerHTML=icon(kind==='opp'?'bolt':'person');const words=el('div','rf-head-copy'),title=el('div','rf-title');title.append(el('h2','',config[0]),el('span','rf-badge',config[1]));words.append(title,el('p','',config[2]));head.append(mark,words,close);
const fields=el('div','rf-fields');for(const child of [...form.children])if(![head,actions,error].includes(child))fields.append(child);form.insertBefore(fields,error||actions);
for(const label of fields.querySelectorAll('label')){
const input=label.querySelector('input:not([type=hidden]),select,textarea');if(!input)continue;
const texts=[...label.childNodes].filter(n=>n.nodeType===3&&n.textContent.trim());if(texts.length){const caption=el('span','rf-label',texts.map(n=>n.textContent.trim()).join(' '));texts[0].before(caption);texts.forEach(n=>n.remove());if(input.required)caption.append(el('span','rf-required',' *'))}
if(['contact','phone'].includes(input.name))label.classList.add('rf-half');
const placeholders={name:kind==='opp'?'Contoh: Fasilitas modal kerja toko grosir':'Contoh: PT Bali Surya Abadi atau Ni Made Suartini',contact:'Nama PIC / perwakilan',phone:'Contoh: 0812 3456 7890',cif:'Kosongkan jika belum memiliki CIF',nik:'Masukkan 16 digit NIK',address:'Jalan, nomor, kelurahan, dan kota',acquisitionReference:'Nama pemberi referral atau referensi campaign',need:'Jelaskan kebutuhan dan tujuan nasabah…'};
if(placeholders[input.name]&&!input.value&&input.tagName!=='SELECT')input.placeholder=placeholders[input.name];
}
const nik=form.querySelector('[name=nik]');if(nik){nik.maxLength=16;nik.inputMode='numeric';nik.pattern='[0-9]{16}';const count=el('span','rf-counter');nik.closest('label').querySelector('.rf-label')?.append(count);const update=()=>count.textContent=nik.value.length+' / 16 digit';nik.addEventListener('input',update);update();hint(nik,'Opsional. Jika diisi, NIK harus tepat 16 digit.')}
hint(form.querySelector('[name=cif]'),'CIF diisi bila tersedia. Belum terhubung ke Core Banking.');
const notice=fields.querySelector(':scope > .hint');if(kind==='lead'&&notice)notice.classList.add('rf-notice');
if(kind==='lead'){group(form,'Kebutuhan & penanganan',['branch','product']);}
if(kind==='customer'){group(form,'Alamat & penanganan',['address']);}
if(kind==='opp'){
const query=form.querySelector('#profileQuery');if(query){query.placeholder='Cari nama, NIK, CIF, atau nomor telepon…';query.closest('label').classList.add('rf-party-label');const count=el('span','rf-party-count');count.id='rfPartyCount';query.closest('label').querySelector('.rf-label')?.append(count);}
group(form,'Rincian peluang bisnis',['name']);rfPicker(query?.value||'');
}
const product=form.querySelector('select[name=product]');if(product){const options=[...product.options].filter(o=>o.value&&!/belum|pilih/i.test(o.textContent)),preferred=options.filter(o=>/KUR|Modal Kerja|Deposito/i.test(o.textContent)).slice(0,3);if(preferred.length){const shortcuts=el('div','rf-shortcuts');shortcuts.append(el('small','','Pilihan produk:'));for(const option of preferred){const b=el('button','',option.textContent);b.type='button';b.onclick=()=>{product.value=option.value;product.dispatchEvent(new Event('change',{bubbles:true}));for(const c of shortcuts.querySelectorAll('button'))c.setAttribute('aria-pressed',String(c===b))};shortcuts.append(b)}product.closest('label').after(shortcuts)}}
if(actions){actions.classList.add('rf-footer');const context=el('small','rf-context','Kantor: '+(typeof activeBranch==='string'?activeBranch:'kantor aktif'));context.title='Data disimpan setelah Anda menekan Simpan.';actions.prepend(context);const save=actions.querySelector('button.primary');if(save){save.innerHTML=icon('check')+'<span>'+config[3]+'</span>';save.setAttribute('aria-label',config[3]);}}
}
const oldLead=createLead;createLead=function(){const r=oldLead.apply(this,arguments);if(typeof journey==='undefined'||!journey)decorate('lead');return r};
const oldCustomer=directCustomer;directCustomer=function(){const r=oldCustomer.apply(this,arguments);if(typeof journey==='undefined'||!journey)decorate('customer');return r};
const oldOpp=newOpp;newOpp=function(){const before=document.querySelector('#form');const r=oldOpp.apply(this,arguments);const form=document.querySelector('#form');if(form&&form!==before&&form.querySelector('[name=acquisitionSource]'))decorate('opp');return r};
const oldPicker=taskPickerResults;taskPickerResults=function(value){if(document.querySelector('#form[data-create-kind=opp]'))return rfPicker(value);return oldPicker.apply(this,arguments)};
const oldChoose=chooseTaskProfile;chooseTaskProfile=function(pid){const r=oldChoose.apply(this,arguments);if(document.querySelector('#form[data-create-kind=opp]'))rfPicker('');return r};
function rfPicker(value){
const form=document.querySelector('#form[data-create-kind=opp]'),list=form?.querySelector('#profileResults');if(!list)return;
const q=String(value||'').toLocaleLowerCase(),selected=form.querySelector('#taskProfile')?.value,locked=form.querySelector('#profileQuery')?.readOnly;
const candidates=visible(db.profiles).filter(p=>(!locked||p.id===selected)&&(!q||p.id===selected||[p.name,p.phone,p.contact,p.nik,p.cif].join(' ').toLocaleLowerCase().includes(q)));
candidates.sort((a,b)=>Number(b.id===selected)-Number(a.id===selected));const count=form.querySelector('#rfPartyCount');if(count)count.textContent=candidates.length+' '+(locked?'terhubung':'hasil');
list.classList.add('rf-party-list');list.replaceChildren();
for(const p of candidates.slice(0,6)){const chosen=p.id===selected,b=el('button','rf-party'+(chosen?' is-selected':''));b.type='button';b.setAttribute('aria-pressed',String(chosen));b.disabled=!!locked;b.onclick=()=>chooseTaskProfile(p.id);
const avatar=el('span','rf-avatar',String(p.name||'?').split(/\s+/).slice(0,2).map(w=>w[0]).join(''));const copy=el('span','rf-party-copy'),top=el('span','rf-party-name');top.append(el('strong','',p.name),el('span','rf-badge',p.relation==='Customer'?'Customer':'Lead'));copy.append(top,el('small','',[p.cif?'CIF: '+p.cif:p.contact,p.branch,p.phone].filter(Boolean).join(' · ')||'Informasi kontak belum tersedia'));const action=el('span','rf-party-action',chosen?'':'Pilih');if(chosen)action.innerHTML=icon('check');b.append(avatar,copy,action);list.append(b)}
if(!candidates.length)list.append(el('p','rf-empty','Tidak ada Lead / Customer yang sesuai dalam akses Anda.'));
if(candidates.length>6)list.append(el('small','rf-results-note','Menampilkan 6 dari '+candidates.length+' hasil. Persempit pencarian untuk menemukan nasabah.'));
}
})();
