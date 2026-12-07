const toast = document.getElementById('toast');
let toastTimer;
function notify(message){toast.textContent=message;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2600)}

// Edição dos textos: ativa o modo de edição e guarda as alterações neste navegador.
const editToggle=document.getElementById('editToggle');
const editable=[...document.querySelectorAll('[data-editable]')];
let editing=false;
const saved=JSON.parse(localStorage.getItem('clauGigiTexts')||'{}');
editable.forEach((el,i)=>{if(saved[i]!==undefined)el.innerHTML=saved[i]});
function saveTexts(){const data={};editable.forEach((el,i)=>data[i]=el.innerHTML);localStorage.setItem('clauGigiTexts',JSON.stringify(data))}
editToggle.addEventListener('click',()=>{editing=!editing;document.body.classList.toggle('editing',editing);editToggle.classList.toggle('active',editing);editable.forEach(el=>el.contentEditable=editing?'true':'false');if(!editing)saveTexts();notify(editing?'Modo de edição ativo: clica nos textos para os alterar.':'Alterações guardadas neste navegador.')});
editable.forEach(el=>el.addEventListener('input',saveTexts));

// Fotografias pessoais nas molduras do scrapbook.
document.querySelectorAll('input[data-photo]').forEach(input=>input.addEventListener('change',()=>{const file=input.files&&input.files[0];if(!file)return;if(!file.type.startsWith('image/')){notify('Escolhe um ficheiro de imagem.');return}const reader=new FileReader();reader.onload=()=>{const frame=input.closest('.memory-image');let img=frame.querySelector('img');if(!img){img=document.createElement('img');frame.prepend(img)}img.src=reader.result;img.alt='Fotografia adicionada ao álbum';frame.classList.remove('placeholder');const photos=JSON.parse(localStorage.getItem('clauGigiPhotos')||'{}');photos[input.dataset.photo]=reader.result;try{localStorage.setItem('clauGigiPhotos',JSON.stringify(photos));notify('Fotografia adicionada e guardada neste navegador.')}catch(e){notify('Fotografia adicionada. É demasiado grande para guardar permanentemente; mantém este navegador aberto.')}};reader.readAsDataURL(file)}));
const storedPhotos=JSON.parse(localStorage.getItem('clauGigiPhotos')||'{}');Object.entries(storedPhotos).forEach(([index,src])=>{const input=document.querySelector(`input[data-photo="${index}"]`);if(!input)return;const frame=input.closest('.memory-image');let img=frame.querySelector('img');if(!img){img=document.createElement('img');frame.prepend(img)}img.src=src;frame.classList.remove('placeholder')});

// Cartas: textos iniciais propositadamente genéricos para serem personalizados.
const letters={
 misses:{title:'Quando tiveres saudades minhas',text:'Se estás a ler isto, queria poder estar aí contigo agora. Até lá, lembra-te de que há alguém deste lado a pensar em ti, a torcer por ti e a contar os dias para voltar a estar ao teu lado. Fecha os olhos por um instante e imagina um abraço meu. Gosto muito de ti, Clau. ♡'},
 hard:{title:'Num dia menos bom',text:'Nem todos os dias têm de correr bem. Não precisas de estar sempre feliz, nem de resolver tudo de uma vez. Espero que te lembres de como és importante e de que não tens de enfrentar tudo sozinha. Estou aqui para te ouvir, apoiar e fazer equipa contigo. Um dia de cada vez. ♡'},
 future:{title:'Para uma próxima conquista',text:'Mais uma página, mais uma memória e mais uma razão para estarmos orgulhosos. Espero que estejamos a celebrar juntos, com aquele sorriso de quem sabe tudo o que foi preciso para chegar aqui. Que venham muitas mais conquistas — tuas, minhas e nossas. ♡'}
};
const reveal=document.getElementById('letterReveal');
document.querySelectorAll('[data-letter]').forEach(btn=>btn.addEventListener('click',()=>{const item=letters[btn.dataset.letter];document.getElementById('letterTitle').textContent=item.title;document.getElementById('letterText').textContent=item.text;reveal.hidden=false;reveal.scrollIntoView({behavior:'smooth',block:'center'})}));
document.getElementById('closeLetter').addEventListener('click',()=>reveal.hidden=true);

document.getElementById('printBtn').addEventListener('click',()=>{saveTexts();window.print()});
// Som não é reproduzido automaticamente. O botão explica como acrescentar uma faixa própria.
document.getElementById('musicToggle').addEventListener('click',()=>notify('A música fica opcional: podes acrescentar a tua faixa favorita ao projeto antes de oferecer.'));
