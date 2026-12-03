/* Bingo Inteligente V9.3 — abertura didática em 2 imagens.
   A V9.2 permanece intacta: este módulo só intercepta os dois primeiros
   passos da demonstração, ANTES de qualquer pedra ser sorteada. */
(()=>{
  'use strict';
  const $=id=>document.getElementById(id);
  const ART_FILE='Noite_Estrelada_Van_Gogh_Recriacao_Fiel_16x9.jpg';
  // Contorno vetorial do Paraná (geometria de malhas do IBGE, simplificada
  // para exibição). Renderizado no navegador: não requer arquivo de mapa.
  const PR_PATH='M692,614 L682,591 L695,576 L711,567 L734,575 L759,562 L776,538 L803,552 L815,543 L825,547 L858,540 L901,567 L932,555 L949,542 L1031,535 L1046,501 L1068,472 L1080,470 L1095,449 L1077,408 L1066,413 L1055,406 L1036,420 L1031,409 L1038,373 L1030,366 L958,366 L952,370 L939,365 L946,321 L934,308 L935,298 L916,283 L912,269 L900,259 L907,253 L898,218 L902,210 L898,187 L886,170 L843,139 L824,145 L776,139 L747,145 L744,134 L730,125 L683,109 L629,108 L575,90 L569,107 L523,101 L516,95 L494,101 L473,95 L450,102 L432,117 L393,137 L382,151 L381,167 L365,197 L340,208 L324,262 L313,280 L298,289 L290,300 L301,328 L276,414 L280,428 L255,467 L258,485 L277,495 L296,481 L312,484 L316,476 L336,484 L354,498 L356,534 L369,543 L381,570 L408,574 L419,570 L442,582 L460,585 L502,584 L535,594 L572,598 L588,608 L615,613 L655,613 L668,630 L671,623 L690,619 L692,614 Z';
  const mapSVG=`<svg class="b93-map-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Silhueta do estado brasileiro a descobrir">
    <defs><linearGradient id="b93-map-fill" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#27e3ff"/><stop offset=".48" stop-color="#1989e3"/><stop offset="1" stop-color="#2544ae"/></linearGradient>
    <pattern id="b93-grid" width="56" height="56" patternUnits="userSpaceOnUse"><path d="M56 0H0V56" fill="none" stroke="#9fcdfb" stroke-opacity=".08" stroke-width="1"/></pattern></defs>
    <rect width="1280" height="720" fill="url(#b93-grid)"/>
    <path d="${PR_PATH}" fill="url(#b93-map-fill)" stroke="#baf5ff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="${PR_PATH}" fill="none" stroke="#ffffff" stroke-opacity=".35" stroke-width="1.4"/></svg>`;
  let completed=false; let activeRoot=null;let stage='art';let sourceButton=null;
  const allRoots=[];
  function createScreen(id,where){
    const el=document.createElement('div');el.id=id;el.className='b93-demo';el.hidden=true;
    el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');
    el.setAttribute('aria-label','Demonstração visual antes do sorteio');
    el.innerHTML=`<div class="b93-stage">
      <div class="b93-visual" data-b93-visual></div>
      <span class="b93-eyebrow" data-b93-eyebrow>DESAFIO VISUAL · 01 DE 02</span>
      <span class="b93-caption">BINGO INTELIGENTE · V9.3</span>
      <div class="b93-footer"><div class="b93-questions"><span class="b93-kicker" data-b93-kicker>OBSERVE A OBRA</span>
        <h2 class="b93-question" data-b93-question></h2><span class="b93-subtitle" data-b93-subtitle></span></div>
        <div class="b93-actions"><button type="button" class="b93-next" data-b93-next></button>
        <button type="button" class="b93-skip" data-b93-skip>Pular demonstração</button></div></div></div>`;
    where.appendChild(el);
    el.querySelector('[data-b93-next]').addEventListener('click',stepForward);
    el.querySelector('[data-b93-skip]').addEventListener('click',skip);
    allRoots.push(el);return el;
  }
  const normal=createScreen('b93Normal',document.body);
  const projection=createScreen('b93Projection',$('presentation'));
  function updateScreen(){
    if(!activeRoot)return;
    const art=stage==='art';const root=activeRoot;
    root.querySelector('[data-b93-visual]').innerHTML=art?
      `<img class="b93-art" src="${ART_FILE}" alt="Recriação em cores intensas da pintura A Noite Estrelada, com céu azul em espirais e estrelas amarelas"/>`:
      `<div class="b93-map-backdrop"></div>${mapSVG}`;
    root.querySelector('[data-b93-eyebrow]').textContent=art?'DESAFIO VISUAL · 01 DE 02':'DESAFIO GEOGRÁFICO · 02 DE 02';
    root.querySelector('[data-b93-kicker]').textContent=art?'OBSERVE A PINTURA':'OBSERVE O MAPA';
    root.querySelector('[data-b93-question]').textContent=art?'Qual é o nome desta obra e quem é seu artista?':'Qual estado brasileiro está representado neste mapa?';
    root.querySelector('[data-b93-subtitle]').textContent=art?'Formule uma hipótese antes de avançar para a próxima imagem.':'Apresente sua hipótese e justifique pelas características do contorno.';
    root.querySelector('[data-b93-next]').textContent=art?'PRÓXIMO: MAPA DO ESTADO →':'INICIAR SORTEIO NORMAL →';
  }
  function isFirstDraw(){return Number($('statDrawn')?.textContent||0)===0}
  async function openIntro(button){
    sourceButton=button;stage='art';activeRoot=document.fullscreenElement===$('presentation')?projection:normal;
    activeRoot.hidden=false;updateScreen();
    if(activeRoot===normal&&normal.requestFullscreen&&!document.fullscreenElement){
      try{await normal.requestFullscreen({navigationUI:'hide'})}catch(err){/* fallback: ocupa a janela */}
    }
    activeRoot.querySelector('[data-b93-next]').focus({preventScroll:true});
  }
  async function dismiss(shouldSort){
    const root=activeRoot;activeRoot=null;completed=true;
    if(root){root.hidden=true;root.querySelector('[data-b93-visual]').innerHTML='';}
    if(document.fullscreenElement===normal){try{await document.exitFullscreen()}catch(err){}}
    // Não altera o método de sorteio nem as regras de pares e trios da V9.2.
    // Só aciona o mesmo botão já usado pelo professor antes da apresentação.
    if(shouldSort&&sourceButton){sourceButton.click()}
    else if(sourceButton)sourceButton.focus({preventScroll:true});
    sourceButton=null;
  }
  function stepForward(){if(!activeRoot)return;if(stage==='art'){stage='map';updateScreen();activeRoot.querySelector('[data-b93-next]').focus({preventScroll:true})}else{dismiss(true)}}
  function skip(){dismiss(false)}
  function intercept(event){
    if(activeRoot){event.preventDefault();event.stopImmediatePropagation();return}
    if(completed||!isFirstDraw())return;
    event.preventDefault();event.stopImmediatePropagation();openIntro(event.currentTarget);
  }
  for(const id of ['btnDraw','fsDraw'])$(id).addEventListener('click',intercept,true);
  $('btnRestart').addEventListener('click',()=>{
    // Executa APÓS a confirmação do próprio Bingo. Se o usuário cancelou, nada muda.
    setTimeout(()=>{if(isFirstDraw())completed=false},0);
  });
  // Uma nova planilha de matriz inicia nova apresentação somente se ainda não houver sorteios.
  for(const id of ['matrixFile','mgMatrixFile']){
    $(id)?.addEventListener('change',()=>{if(isFirstDraw())completed=false});
  }
  document.addEventListener('keydown',event=>{
    if(!activeRoot)return;
    if(event.key==='Escape'){event.preventDefault();skip()}
    else if(event.key==='Enter'&&event.target===activeRoot){event.preventDefault();stepForward()}
  },true);
  document.addEventListener('fullscreenchange',()=>{
    if(activeRoot===normal&&!document.fullscreenElement){
      // ESC do navegador: não manter camada invisível bloqueando o Bingo.
      if(activeRoot)skip();
    }
  });
  window.BingoVisualDemo={version:'9.3',getActiveStage:()=>activeRoot?stage:null};
})();
