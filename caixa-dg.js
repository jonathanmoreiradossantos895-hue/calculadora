/* Jholsom - caixa-dg.js */
(function(){var s=document.createElement("style");s.textContent="\n#jholsom-dgcalc{box-sizing:border-box;display:block;width:100%;max-width:1480px;position:relative;margin:20px auto;padding:24px;background:#101923;color:#f3f7fb;border-radius:16px;font:15px Arial,sans-serif;line-height:1.5;clear:both}\n#jholsom-dgcalc *{box-sizing:border-box}\n#jholsom-dgcalc h2{font-size:27px;margin:0 0 8px;color:#fff}\n#jholsom-dgcalc h3{font-size:18px;color:#dcefff;margin:0 0 14px}\n#jholsom-dgcalc p{color:#b8c9d5;margin:0 0 16px}\n#jholsom-dgcalc .jh-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;align-items:start}\n#jholsom-dgcalc .jh-panel{background:#1b2936;border:1px solid #304456;border-radius:12px;padding:18px;margin:14px 0;min-width:0}\n#jholsom-dgcalc label{display:block;font-weight:600;font-size:13px;color:#dbe9f3;margin-bottom:5px}\n#jholsom-dgcalc input,#jholsom-dgcalc select{display:block;width:100%;min-width:0;height:43px;border:1px solid #506579;border-radius:8px;background:#0c1520;color:#fff;padding:9px;font:inherit}\n#jholsom-dgcalc input:focus,#jholsom-dgcalc select:focus{outline:2px solid #42b8ff}\n#jholsom-dgcalc .jh-check{display:flex;align-items:center;gap:8px;height:43px;margin-top:26px}\n#jholsom-dgcalc .jh-check input{width:20px;height:20px;margin:0}\n#jholsom-dgcalc .jh-check label{margin:0}\n#jholsom-dgcalc .jh-hint{font-size:12px;color:#aebfcd;margin-top:8px}\n#jholsom-dgcalc button{border:0;background:#087fd4;color:#fff;font-weight:bold;border-radius:9px;padding:13px 22px;cursor:pointer;font-size:16px}\n#jholsom-dgcalc button:hover{background:#0a97ef}\n#jholsom-dgcalc .jh-results{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin-top:15px}\n#jholsom-dgcalc .jh-result{min-width:0;padding:16px;background:#102a25;border:1px solid #236d52;border-radius:10px}\n#jholsom-dgcalc .jh-result small{display:block;color:#b5d8c9;font-size:12px}\n#jholsom-dgcalc .jh-result strong{display:block;color:#62f0a0;font-size:24px;margin-top:6px;overflow-wrap:anywhere}\n#jholsom-dgcalc .jh-result.jh-warn{background:#2c2610;border-color:#8a7322}\n#jholsom-dgcalc .jh-result.jh-warn small{color:#e6d59a}\n#jholsom-dgcalc .jh-result.jh-warn strong{color:#ffd54a}\n#jholsom-dgcalc .jh-result.jh-bad{background:#2e1414;border-color:#8b2c2c}\n#jholsom-dgcalc .jh-result.jh-bad small{color:#f0b9b9}\n#jholsom-dgcalc .jh-result.jh-bad strong{color:#ff7b7b}\n#jholsom-dgcalc .jh-alerts div{margin-top:10px;padding:10px 14px;border-radius:8px;background:#2c2610;border:1px solid #8a7322;color:#ffe9a6;font-size:14px}\n#jholsom-dgcalc .jh-alerts div.jh-red{background:#2e1414;border-color:#8b2c2c;color:#ffc4c4}\n#jholsom-dgcalc .jh-build{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:16px}\n#jholsom-dgcalc table{width:100%;border-collapse:collapse;font-size:14px}\n#jholsom-dgcalc th,#jholsom-dgcalc td{text-align:left;padding:7px 8px;border-bottom:1px solid #304456}\n#jholsom-dgcalc th{color:#9fd3ff;font-size:12px;text-transform:uppercase}\n#jholsom-dgcalc td.n,#jholsom-dgcalc th.n{text-align:right;white-space:nowrap}\n#jholsom-dgcalc svg{width:100%;height:auto;max-height:260px;display:block}\n#jholsom-dgcalc .jh-pieces{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;align-items:start}\n#jholsom-dgcalc .jh-piece{background:#0c1520;border:1px solid #304456;border-radius:10px;padding:10px}\n#jholsom-dgcalc .jh-pname{font-weight:700;font-size:13px;color:#dbe9f3;margin-bottom:4px}\n#jholsom-dgcalc .jh-let{display:inline-block;min-width:20px;height:20px;line-height:20px;text-align:center;border-radius:50%;background:#087fd4;color:#fff;font-size:12px;margin-right:4px}\n#jholsom-dgcalc .jh-pname span{color:#62f0a0;margin-left:4px}\n#jholsom-dgcalc .jh-dsp{background:#05090d;border:1px solid #2a3a48;border-radius:12px;padding:12px}\n#jholsom-dgcalc .jh-dsp-screen{background:#0a1a14;border:1px solid #1d4a37;border-radius:8px;margin-bottom:12px;overflow:hidden}\n#jholsom-dgcalc .jh-dsp-screen svg{max-height:none}\n#jholsom-dgcalc .jh-dsp-row{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}\n#jholsom-dgcalc .jh-ch{background:#121c26;border:1px solid #304456;border-radius:10px;padding:10px;min-width:0}\n#jholsom-dgcalc .jh-ch-head{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px}\n#jholsom-dgcalc .jh-ch-head span{font:bold 20px Arial,sans-serif;color:#fff;letter-spacing:.02em}\n#jholsom-dgcalc .jh-ch-head small{flex:1 1 120px;color:#aebfcd;font-size:12px;min-width:0}\n#jholsom-dgcalc .jh-on{display:flex;align-items:center;margin:0;cursor:pointer}\n#jholsom-dgcalc .jh-on input{position:absolute;opacity:0;width:1px;height:1px}\n#jholsom-dgcalc .jh-on b{display:inline-block;padding:6px 14px;border-radius:6px;background:#2a3a48;color:#7d8e9c;font-size:13px;border:1px solid #3d5163}\n#jholsom-dgcalc .jh-on input:checked+b{background:#1d6b4a;color:#c9ffe2;border-color:#62f0a0;box-shadow:0 0 8px rgba(98,240,160,.35)}\n#jholsom-dgcalc .jh-on input:focus-visible+b{outline:2px solid #42b8ff}\n#jholsom-dgcalc .jh-ch-body{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}\n@media(max-width:480px){#jholsom-dgcalc .jh-dsp-row{grid-template-columns:minmax(0,1fr)}}\n#jholsom-dgcalc td small{color:#9fd3ff;font-size:12px}\n#jholsom-dgcalc .jh-note{font-size:13px;color:#b9cbd8;margin-top:14px}\n#jholsom-dgcalc .jh-error{color:#ffb2aa;font-weight:bold;margin-top:12px}\n#jholsom-dgcalc .jh-layout{display:grid;grid-template-columns:minmax(0,1fr);gap:0 20px}\n@media(min-width:1150px){#jholsom-dgcalc .jh-layout{grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);align-items:start}#jholsom-dgcalc .jh-left .jh-grid,#jholsom-dgcalc .jh-right .jh-results{grid-template-columns:repeat(2,minmax(0,1fr))}#jholsom-dgcalc .jh-right .jh-build{grid-template-columns:minmax(0,1fr)}#jholsom-dgcalc .jh-right .jh-results{margin-top:14px}}\n@media(max-width:1050px){#jholsom-dgcalc .jh-grid,#jholsom-dgcalc .jh-results{grid-template-columns:repeat(3,minmax(0,1fr))}#jholsom-dgcalc .jh-build{grid-template-columns:minmax(0,1fr)}}\n@media(max-width:750px){#jholsom-dgcalc .jh-grid,#jholsom-dgcalc .jh-results{grid-template-columns:repeat(2,minmax(0,1fr))}}\n@media(max-width:480px){#jholsom-dgcalc .jh-pieces{grid-template-columns:minmax(0,1fr)}#jholsom-dgcalc{padding:12px;border-radius:10px}#jholsom-dgcalc .jh-panel{padding:12px}#jholsom-dgcalc h2{font-size:22px}#jholsom-dgcalc .jh-grid,#jholsom-dgcalc .jh-results{grid-template-columns:minmax(0,1fr)}#jholsom-dgcalc .jh-check{margin-top:0}}\n\n#jholsom-caixa-dg{width:100% !important;max-width:none !important}\n#jholsom-dgcalc{position:relative !important;width:100vw !important;max-width:none !important;left:50% !important;margin-left:-50vw !important;margin-right:0 !important;border-radius:0 !important;box-sizing:border-box !important}\n";(document.head||document.documentElement).appendChild(s);})();

(function(){
function init(){
if(document.getElementById('jholsom-dgcalc'))return;
var MARK='jholsom-caixa-dg';
var host=document.getElementById(MARK);
if(!host){
var walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null,false),node;
while((node=walker.nextNode())){
if(node.nodeValue.indexOf(MARK)!==-1){
var par=node.parentNode;
if(par&&/^(P|DIV|SPAN)$/i.test(par.tagName)){
host=document.createElement('div');
host.id=MARK;
par.parentNode.insertBefore(host,par.nextSibling);
par.style.display='none';
break;
}
}
}
}
if(!host)return;

var coluna=host.closest('.col-md-8');
if(coluna){
coluna.style.setProperty('flex','0 0 100%','important');
coluna.style.setProperty('max-width','100%','important');
coluna.style.setProperty('width','100%','important');
coluna.style.setProperty('margin-left','auto','important');
coluna.style.setProperty('margin-right','auto','important');
}
host.style.setProperty('display','block');
host.style.setProperty('width','100%');
host.style.setProperty('max-width','1480px');
host.style.setProperty('margin-left','auto');
host.style.setProperty('margin-right','auto');
host.style.setProperty('box-sizing','border-box');

host.innerHTML='<section id="jholsom-dgcalc">'+
'<h2>CALCULADORA DE CAIXAS | CAIXA DG INVERTIDA | JHOLSOM</h2>'+
'<p>Caixa DG invertida: falante virado para dentro, no fundo de uma boca (horn) com as 4 paredes inclinadas, e duto r\u00e9gua em cima, dividido em 3 por 2 travessas. Calcula o duto, a sintonia da boca, as medidas da caixa, o travamento e o plano de corte, para 1 ou 2 falantes.</p>'+
'<div id="jd-example" style="margin:0 0 6px;padding:10px 14px;border-radius:8px;background:#102a25;border:1px solid #236d52;color:#b5f5d0;font-size:14px"><b>Exemplo j\u00e1 preenchido:</b> 2 falantes JBL Tornado 15SWT-3000 (1500 W), 120 litros, sintonia de 45 Hz, boca de 20 cm e altura do duto sugerida pela calculadora. Para o seu projeto, troque os dados pelos do seu falante e clique em Calcular caixa.</div>'+
'<div class="jh-layout"><div class="jh-left">'+
'<div class="jh-panel"><h3>1. Alto-falantes</h3><div class="jh-grid">'+
field('size','Di\u00e2metro nominal (polegadas)',15,'1','30','1')+
field('power','Pot\u00eancia de cada falante (W RMS)',1500,'1','20000','1')+
field('qty','Quantidade de falantes',2,'1','4','1')+
field('spdisp','Deslocamento do falante (litros) \u2014 n\u00e3o precisa preencher',"",'0','100','0.1')+
field('xmax','Xmax (mm)',10.6,'1','80','0.1')+
field('sd','Sd (cm\u00b2) \u2014 opcional',824,'10','5000','1')+
field('fs','Fs (Hz) \u2014 opcional',41,'1','200','0.1')+
field('qts','Qts \u2014 opcional',0.44,'0.01','5','0.001')+
field('vas','Vas (litros) \u2014 opcional',76.35,'0.01','1000','0.1')+
field('qes','Qes \u2014 opcional',0.452,'0.01','5','0.001')+
'</div><div class="jh-hint">Sd e Xmax est\u00e3o no manual do falante. Sem Sd, a calculadora estima pela polegada. Fs, Qts e Vas servem para a sugest\u00e3o autom\u00e1tica de caixa, na parte 2.</div></div>'+
'<div class="jh-panel"><h3>2. Caixa e sintonia</h3>'+
'<div class="jh-grid">'+
select('sugmode','N\u00e3o sabe o volume e a sintonia?',[['params','Sugerir pelos par\u00e2metros (Fs, Qts, Vas)'],['size','Sugerir pelo tamanho do falante']],'params')+
select('style','Estilo do som',[['spl','Grave forte (press\u00e3o)'],['sq','Som de qualidade (SQ)']],'spl')+
'<div><label>&nbsp;</label><button id="jd-suggest" type="button" style="width:100%;height:43px;padding:0 12px;font-size:14px;background:#1d6b4a">SUGERIR VOLUME E SINTONIA</button></div>'+
'</div><div id="jd-sugmsg" class="jh-hint"></div>'+
'<div class="jh-grid" style="margin-top:14px">'+
field('net','Volume l\u00edquido desejado (litros, total)',120,'1','2000','0.1')+
field('fb','Sintonia desejada Fb (Hz)',45,'10','200','0.1')+
select('trav','Travamento interno',[['auto','Autom\u00e1tico (pelo tamanho do falante)'],['h','1 travessa horizontal'],['x','Cruz (horizontal + vertical)'],['none','Sem travamento']],'auto')+
field('brace','Outros refor\u00e7os extras (litros)',0,'0','200','0.1')+
field('other','Outros deslocamentos internos (litros)',0,'0','200','0.1')+
'</div><div class="jh-hint">O volume \u00e9 o da c\u00e2mara de tr\u00e1s (atr\u00e1s do falante); com mais de um falante, \u00e9 o total das c\u00e2maras. Como o falante vai invertido, o \u00edm\u00e3 fica na boca e o falante n\u00e3o tira volume da c\u00e2mara: por isso o deslocamento n\u00e3o precisa ser preenchido. Travamento autom\u00e1tico: at\u00e9 12" leva uma travessa horizontal; 15" e 18" levam uma cruz (barra horizontal e vertical inteiras, cruzadas no meio). O volume das travessas j\u00e1 \u00e9 descontado.</div></div>'+
'<div class="jh-panel"><h3>3. Duto r\u00e9gua e boca (horn)</h3><div class="jh-grid">'+
field('clen','Profundidade da boca / horn (cm)',20,'5','200','0.1')+
field('dh','Altura do duto (cm) \u2014 em branco: a calculadora sugere',"",'2','40','0.1')+
'</div><div class="jh-hint">O duto r\u00e9gua vai em cima, na largura toda de cada c\u00e2mara, da frente at\u00e9 passar a madeira do falante, e leva 2 travessas que dividem ele em 3 dutinhos (a espessura delas j\u00e1 \u00e9 descontada). Em branco, a altura do duto sai sugerida para o ar n\u00e3o assoprar. A boca (horn) \u00e9 a parte da frente at\u00e9 a madeira do falante: o padr\u00e3o no carro \u00e9 20 cm; pared\u00e3o ou carretinha usam 30 ou 40 cm. Boca maior toca mais grave.</div></div>'+
'<div class="jh-panel"><h3>4. Madeira e medidas</h3><div class="jh-grid">'+
field('wood','Espessura da madeira (mm)',15,'3','60','1')+
'<div class="jh-check"><input id="jd-double" type="checkbox"><label for="jd-double">Frente dupla</label></div>'+
field('wext','Largura externa (cm)',"",'10','400','0.1')+
field('hext','Altura externa (cm)',"",'10','300','0.1')+
'</div><div class="jh-hint">Deixe largura e altura em branco para a calculadora escolher (c\u00e2mara do tamanho do falante, com o duto em cima), ou preencha as duas e ela acha a profundidade. Com 2 falantes ou mais, cada um fica na sua c\u00e2mara, com a sua boca e o seu duto, separados por divis\u00f3ria.</div></div>'+
'<div class="jh-panel"><h3>5. Crossover (igual processador de \u00e1udio)</h3>'+
'<div class="jh-dsp">'+
'<div class="jh-dsp-screen"><svg id="jd-fscreen" viewBox="0 0 600 120" xmlns="http://www.w3.org/2000/svg"></svg></div>'+
'<div class="jh-dsp-row">'+
'<div class="jh-ch"><div class="jh-ch-head"><span>HPF</span><small>passa-alta \u00b7 corte de baixo (subs\u00f4nico)</small><label class="jh-on"><input id="jd-hpon" type="checkbox"><b>ON</b></label></div>'+
'<div class="jh-ch-body">'+field('hpf','Frequ\u00eancia (Hz)',30,'5','500','1')+select('hps','Inclina\u00e7\u00e3o',[['6','6 dB/oit'],['12','12 dB/oit'],['18','18 dB/oit'],['24','24 dB/oit'],['36','36 dB/oit'],['48','48 dB/oit']],'24')+'</div></div>'+
'<div class="jh-ch"><div class="jh-ch-head"><span>LPF</span><small>passa-baixa \u00b7 corte de cima</small><label class="jh-on"><input id="jd-lpon" type="checkbox"><b>ON</b></label></div>'+
'<div class="jh-ch-body">'+field('lpf','Frequ\u00eancia (Hz)',80,'20','500','1')+select('lps','Inclina\u00e7\u00e3o',[['6','6 dB/oit'],['12','12 dB/oit'],['18','18 dB/oit'],['24','24 dB/oit'],['36','36 dB/oit'],['48','48 dB/oit']],'24')+'</div></div>'+
'</div></div>'+
'<div class="jh-hint">O grave toca entre o HPF e o LPF. Comece com o HPF um pouco abaixo da sintonia da caixa e o LPF entre 70 e 100 Hz. Os gr\u00e1ficos da parte 7 mudam na hora; a linha cinza \u00e9 o resultado sem filtro.</div></div>'+
'<button id="jd-calculate" type="button">CALCULAR CAIXA</button>'+
'<div id="jd-message" role="status"></div>'+'<div id="jd-graphwrap"></div>'+
'</div><div class="jh-right">'+
'<div class="jh-results" id="jd-results"></div>'+
'<div class="jh-alerts" id="jd-alerts"></div>'+
'<div id="jd-buildwrap"></div>'+
'</div></div>'+
'<div class="jh-note">Comprimento do duto pelo m\u00e9todo de Helmholtz (som a 340 m/s), com a \u00e1rea dos 3 dutinhos de cada c\u00e2mara e o raio equivalente (corre\u00e7\u00e3o de 1,38 \u00d7 raio). O duto come\u00e7a na frente da caixa, passa por cima da boca e entra na c\u00e2mara de tr\u00e1s; o volume dele dentro da c\u00e2mara, a t\u00e1bua de baixo do duto e o travamento j\u00e1 s\u00e3o descontados. A boca toca na frequ\u00eancia de um quarto de onda (34300 \u00f7 4 \u00f7 profundidade em cm). Velocidade do ar estimada no pior caso: falante no Xmax perto da sintonia. At\u00e9 5% da velocidade do som (\u224817 m/s) \u00e9 tranquilo; acima de 8% (\u224827 m/s) o duto tende a assoprar. Os valores s\u00e3o aproximados: confira antes de cortar.</div>'+
'</section>';

function field(id,label,value,min,max,step){
return '<div id="jd-w-'+id+'"><label for="jd-'+id+'">'+label+'</label><input id="jd-'+id+'" type="number" inputmode="decimal" value="'+value+'" min="'+min+'" max="'+max+'" step="'+step+'"></div>';
}
function select(id,label,opts,selected){
var h='<div><label for="jd-'+id+'">'+label+'</label><select id="jd-'+id+'">',i;
for(i=0;i<opts.length;i++)h+='<option value="'+opts[i][0]+'"'+(opts[i][0]===selected?' selected':'')+'>'+opts[i][1]+'</option>';
return h+'</select></div>';
}
function $(id){return document.getElementById('jd-'+id);}
function num(id){return Number($(id).value);}
function fmt(n,d){return n.toLocaleString('pt-BR',{minimumFractionDigits:d,maximumFractionDigits:d});}
function card(label,value,cls){return '<div class="jh-result'+(cls?' '+cls:'')+'"><small>'+label+'</small><strong>'+value+'</strong></div>';}
function fail(msg){
$('message').innerHTML='<div class="jh-error">'+msg+'</div>';
$('results').innerHTML='';$('alerts').innerHTML='';$('buildwrap').innerHTML='';$('graphwrap').innerHTML='';
}
function check(id){
var el=$(id),x=Number(el.value);
if(el.value.trim()===''||!isFinite(x)||x<Number(el.min)||x>Number(el.max)){
fail((el.value.trim()===''?'Preencha o campo: ':'Confira o campo: ')+el.previousSibling.textContent+'.');
return null;
}
return x;
}

var started=false;
function calc(){
started=true;
['brace','other'].forEach(function(id){if($(id).value.trim()==='')$(id).value=0;});
var req=['size','power','qty','xmax','net','fb','brace','other','clen','wood'],v={},i;
for(i=0;i<req.length;i++){v[req[i]]=check(req[i]);if(v[req[i]]===null)return;}
if(v.qty%1){fail('A quantidade de falantes precisa ser inteira.');return;}
v.sd=0;
if($('sd').value.trim()!==''){v.sd=check('sd');if(v.sd===null)return;}
var dbl=$('double').checked,n=v.qty,t=v.wood/10,fronts=dbl?2:1,ft=fronts*t;
var wB=$('wext').value.trim()==='',hB=$('hext').value.trim()==='';
if(wB!==hB){fail('Preencha a largura e a altura externas, ou deixe as duas em branco para a calculadora escolher.');return;}
var fixed=!wB;
if(fixed){v.wext=check('wext');if(v.wext===null)return;v.hext=check('hext');if(v.hext===null)return;}
var Lc=v.clen,cf=34300/(4*Lc);
v.spdisp=0;
var cone=v.size*2.54;

/* Velocidade do ar (por c\u00e2mara: um falante e o seu duto) */
var sdEst=!(v.sd>0);
var sdcm=sdEst?Math.PI*Math.pow(0.41*cone,2):v.sd;
var w=2*Math.PI*v.fb,volVel=w*(sdcm/10000)*(v.xmax/1000);

/* Largura de cada c\u00e2mara */
var A,Hi,h,hAuto=$('dh').value.trim()==='';
if(fixed){A=(v.wext-(n+1)*t)/n;Hi=v.hext-2*t;
if(A<=0||Hi<=0){fail('Largura ou altura externa pequena demais para essa espessura de madeira.');return;}}
else A=Math.round((cone+14)*2)/2;
var ws0=A-2*t;
if(ws0<=6){fail('A c\u00e2mara ficou estreita demais para o duto com as 2 travessas. Aumente a largura.');return;}
/* Altura do duto: sugerida para o ar ficar em uns 10 m/s */
if(hAuto)h=Math.max(3,Math.ceil(volVel/10/ws0*10000*2)/2);
else{h=check('dh');if(h===null)return;}
/* Se o duto n\u00e3o couber na c\u00e2mara, a sugest\u00e3o baixa a altura (at\u00e9 uns 15 m/s) */
var fitTry,Hm,s,Ac,radius,Vc,effLen,len,Lcm,Lb,falta,rente,longo,Lr,FbReal,vel,pct,velCls,hMin,wsl,ductC,tm,bw,hLen,nH,nV,grossC,Di,brC,vLen,zc,it;
for(fitTry=0;fitTry<60;fitTry++){
if(!fixed)Hi=Math.max(A,cone+6)+h+t;
Hm=Hi-h-t;
s=Math.min(A,Hm,cone*0.95+3);
if(Hm<cone*0.92+2){fail('A boca ficou baixa demais para o falante de '+v.size+'": sobram '+fmt(Hm,1)+' cm de altura abaixo do duto. Aumente a altura da caixa ou diminua a altura do duto.');return;}

/* Duto r\u00e9gua em cima, dividido em 3 por 2 travessas */
Ac=ws0*h/10000,radius=Math.sqrt(Ac/Math.PI),Vc=v.net/n/1000;
effLen=Ac*Math.pow(340/w,2)/Vc;
len=effLen-1.377*radius,Lcm=len*100;
if(len<=0){fail('Esta combina\u00e7\u00e3o exige comprimento de duto zero ou negativo. Diminua a altura do duto, ou aumente o volume ou a sintonia.');return;}
Lb=Math.max(Lcm,Lc+ft),falta=Lc+ft-Lcm,rente=falta>=0&&falta<=1,longo=falta>1,Lr=Math.max(Lb-Lc-ft,0.01);
FbReal=(340/(2*Math.PI))*Math.sqrt(Ac/(Vc*(Lb/100+1.377*radius)));
vel=volVel/Ac,pct=vel/343*100,velCls=pct<=5?'':(pct<=8?'jh-warn':'jh-bad');
hMin=volVel/17/ws0*10000,wsl=(ws0)/3;
ductC=A*(h+t)*Lr/1000;

/* Travamento (na c\u00e2mara de tr\u00e1s) */
tm=$('trav').value,bw=v.size>=15?7:6,hLen=A,nH=0,nV=0;
if(tm==='auto')tm=v.size>=15?'x':'h';
if(tm==='x'){nH=1;nV=1;}else if(tm==='h'){nH=1;}
brC=0;vLen=Hi;zc=0;
for(it=0;it<4;it++){
grossC=v.net/n+(v.brace+v.other)/n+ductC+brC;Di=grossC*1000/(A*Hi);
zc=Lc+ft+Di/2;vLen=(zc-bw/2<Lb)?Hi-h-t:Hi;
brC=((nH*hLen+nV*vLen)*bw*t-(tm==='x'?t*t*bw:0))/1000;}
grossC=v.net/n+(v.brace+v.other)/n+ductC+brC;Di=grossC*1000/(A*Hi);
if(!hAuto||Lr+h<=Di||h<=3||volVel/(ws0*(h-0.5)/10000)>15)break;
h-=0.5;}
var C=Lc+ft+Di,We=n*A+(n+1)*t,He=Hi+2*t,De=C+t;
var gross=grossC*n,portVol=ductC*n,brVol=brC*n;
var lt=Math.sqrt(Lc*Lc+Math.pow((Hm-s)/2,2)),ls=Math.sqrt(Lc*Lc+Math.pow((A-s)/2,2));
v.n=n;v.A=A;v.Hi=Hi;v.Hm=Hm;v.h=h;v.s=s;v.ws=wsl;v.Di=Di;v.t=t;v.ft=ft;v.C=C;v.L=Lb;v.Lc=Lc;v.trav={m:tm,bw:bw,zc:zc,vLen:vLen};v.cf=cf;

/* Cards */
$('message').innerHTML='';
$('results').innerHTML=
card('Comprimento do duto (da boca para dentro)',fmt(Lb,1)+' cm')+
card('Altura do duto'+(hAuto?' (sugerida)':''),fmt(h,1)+' cm')+
card('Duto em cima, por c\u00e2mara','3 dutinhos de '+fmt(wsl,1)+' \u00d7 '+fmt(h,1)+' cm')+
card('Boca (horn): sintonia','toca em '+fmt(cf,0)+' Hz')+
card('Boca (horn): profundidade',fmt(Lc,1)+' cm')+
card('Velocidade do ar no duto',fmt(vel,1)+' m/s ('+fmt(pct,1)+'%)',velCls)+
card('Volume do duto dentro da c\u00e2mara',fmt(portVol,2)+' L')+
(tm!=='none'?card('Travamento ('+(tm==='x'?'cruz':'1 travessa')+')',fmt(brVol,2)+' L descontados'):'')+
card('Volume bruto da c\u00e2mara de tr\u00e1s',fmt(gross,1)+' L')+
card('Medidas externas (L \u00d7 A \u00d7 P)',fmt(We,1)+' \u00d7 '+fmt(He,1)+' \u00d7 '+fmt(De,1)+' cm')+
card('\u00c1rea do duto de cada c\u00e2mara',fmt(Ac*10000,1)+' cm\u00b2')+
card('Pot\u00eancia RMS total',fmt(n*v.power,0)+' W');

/* Alertas */
var al=[];
(function(){
var bad=[],q;
function chk(id,lo,hi,nome,ex){var el=$(id);if(el.value.trim()==='')return;var x=Number(el.value);if(!(x>=lo&&x<=hi))bad.push(nome+' = '+fmt(x,x<10?3:1)+' (o normal fica entre '+fmt(lo,lo<1?2:0)+' e '+fmt(hi,hi<10?1:0)+'; exemplo: '+ex+')');}
if(v.power<20)bad.push('Pot\u00eancia = '+fmt(v.power,1)+' W. Se voc\u00ea digitou "1.100" com ponto, o campo entende 1,1 W: digite 1100, sem ponto');
chk('fs',12,150,'Fs','41');chk('qts',0.15,1.5,'Qts','0,44');chk('qes',0.15,2.5,'Qes','0,452');chk('vas',2,700,'Vas','76,3');chk('xmax',2,45,'Xmax','10,6');
if(v.sd>0){q=v.sd/(Math.PI*Math.pow(0.41*cone,2));if(q<0.5||q>2)bad.push('Sd = '+fmt(v.sd,0)+' cm\u00b2, fora do esperado para '+v.size+'" (uns '+fmt(Math.PI*Math.pow(0.41*cone,2),0)+' cm\u00b2). Confira se est\u00e1 em cm\u00b2 e n\u00e3o em m\u00b2');}
var qt=num('qts'),qe=num('qes');if(qt>0&&qe>0&&qe<=qt)bad.push('Qes ('+fmt(qe,3)+') deveria ser maior que o Qts ('+fmt(qt,3)+')');
if(bad.length)al.push(['jh-red','Confira estes valores, parecem digitados errado (v\u00edrgula esquecida ou ponto no lugar da v\u00edrgula): '+bad.join('; ')+'. Os resultados e gr\u00e1ficos ficam errados enquanto isso n\u00e3o for corrigido.']);
})();
if(pct>8)al.push(['jh-red','O duto vai assoprar: ar a '+fmt(vel,1)+' m/s. Use duto de pelo menos '+fmt(hMin,1)+' cm de altura.']);
else if(pct>5)al.push(['','Velocidade do ar no limite ('+fmt(vel,1)+' m/s). Para ficar tranquilo, o ideal seria duto de pelo menos '+fmt(hMin,1)+' cm de altura.']);
if(sdEst)al.push(['','Sd n\u00e3o informado: usado '+fmt(sdcm,0)+' cm\u00b2, estimado pela polegada. Com o Sd do manual a velocidade do ar fica mais precisa.']);
if(Lr+h>Di)al.push(['jh-red','O duto entra '+fmt(Lr,1)+' cm na c\u00e2mara de tr\u00e1s, e ela tem s\u00f3 '+fmt(Di,1)+' cm de fundo: n\u00e3o sobra folga do tamanho da altura do duto ('+fmt(h,1)+' cm) at\u00e9 a traseira. Diminua a altura do duto, aumente o volume ou use uma caixa mais funda.']);
if(longo)al.push(['jh-red','O duto vai da boca at\u00e9 passar a madeira do falante, ent\u00e3o ele tem no m\u00ednimo '+fmt(Lc+ft,1)+' cm (boca + madeira). Para '+fmt(v.fb,0)+' Hz ele precisaria s\u00f3 de '+fmt(Lcm,1)+' cm: com '+fmt(Lb,1)+' cm a caixa vai tocar em uns '+fmt(FbReal,0)+' Hz. Para chegar nos '+fmt(v.fb,0)+' Hz: diminua a boca, aumente a altura do duto ou diminua o volume.']);
if(rente)al.push(['','O duto ('+fmt(Lcm,1)+' cm) ficou rente com a boca mais a madeira do falante ('+fmt(Lc+ft,1)+' cm). Na pr\u00e1tica d\u00e1 certo: a t\u00e1bua de baixo do duto sai com '+fmt(Lb,1)+' cm.']);
else if(!longo&&Lr<3)al.push(['','O duto passa s\u00f3 '+fmt(Lr,1)+' cm da madeira do falante. Funciona, mas confira na montagem: o duto precisa atravessar a madeira do falante.']);
al.push(['','Boca (horn) de '+fmt(Lc,1)+' cm tocando em '+fmt(cf,0)+' Hz'+(n>1?', uma para cada falante':'')+'. O padr\u00e3o no carro \u00e9 uns 20 cm; quem tem espa\u00e7o (pared\u00e3o, carretinha) usa 30 ou 40 cm, e a boca toca mais grave.']);
al.push(['','Duto em cima com 2 travessas por c\u00e2mara (3 dutinhos de '+fmt(wsl,1)+' cm): elas seguram a press\u00e3o e n\u00e3o deixam a madeira do duto vibrar. A espessura delas j\u00e1 est\u00e1 descontada da \u00e1rea do duto.']);
if(tm!=='none')al.push(['','Travamento da c\u00e2mara de tr\u00e1s: '+(tm==='x'?'cruz, uma barra vertical de '+fmt(vLen,1)+' cm e uma horizontal de '+fmt(hLen,1)+' cm, cruzadas no meio com encaixe a meia-madeira':'uma travessa horizontal de '+fmt(hLen,1)+' cm')+(n>1?', em cada c\u00e2mara':'')+', com barras de '+bw+' cm \u00d7 '+fmt(t*10,0)+' mm. Confira se o \u00edm\u00e3 do falante n\u00e3o encosta nela.']);
if(n>1)al.push(['','C\u00e2maras separadas: '+(n-1)+' divis\u00f3ria'+(n>2?'s':'')+' da frente at\u00e9 a traseira. Cada c\u00e2mara tem '+fmt(v.net/n,1)+' L l\u00edquidos, um falante, a sua boca e o seu duto.']);
var ah='';for(i=0;i<al.length;i++)ah+='<div class="'+al[i][0]+'">'+al[i][1]+'</div>';
$('alerts').innerHTML=ah;

/* Plano de corte */
var P=[];
P.push({n:'Madeira do falante'+(dbl?' (dupla)':''),q:n*fronts,w:A,h:Hm,front:1,k:'F',dw:'largura',dh:'altura'});
P.push({n:'Tampo e fundo',q:2,w:We,h:C,k:'T',dw:'largura',dh:'profundidade'});
P.push({n:'Laterais',q:2,w:C,h:Hi,k:'S',dw:'profundidade',dh:'altura'});
if(n>1)P.push({n:'Divis\u00f3ria (separa as c\u00e2maras)',q:n-1,w:C,h:Hi,k:'CT',dw:'profundidade',dh:'altura'});
P.push({n:'Traseira',q:1,w:We,h:He,k:'K',dw:'largura',dh:'altura'});
P.push({n:'T\u00e1bua de baixo do duto (separa o duto da boca)',q:n,w:A,h:Lb,k:'DP',dw:'largura',dh:'comprimento'});
P.push({n:'Travessas do duto (2 por c\u00e2mara)',q:2*n,w:Lb,h:h,k:'DT',dw:'comprimento',dh:'altura'});
P.push({n:'Boca: paredes de cima e de baixo',q:2*n,w:A,w2:s,h:lt,trap:1,k:'HT',dw:'na frente',dw2:'no fundo',dh:'inclinada'});
P.push({n:'Boca: paredes dos lados',q:2*n,w:Hm,w2:s,h:ls,trap:1,k:'HS',dw:'na frente',dw2:'no fundo',dh:'inclinada'});
if(tm!=='none'){P.push({n:'Travessa horizontal ('+bw+' cm de largura)',q:nH*n,w:hLen,h:bw,k:'TH',dw:'comprimento',dh:'largura'});if(nV)P.push({n:'Travessa vertical ('+bw+' cm de largura)',q:nV*n,w:vLen,h:bw,k:'TV',dw:'comprimento',dh:'largura'});}
var tb='',area=0,dr='';
for(i=0;i<P.length;i++){
var pc=P[i],med=pc.trap?fmt(pc.w,1)+' / '+fmt(pc.w2,1)+' \u00d7 '+fmt(pc.h,1)+' cm<br><small>frente / fundo \u00d7 inclinada</small>':fmt(pc.w,1)+' \u00d7 '+fmt(pc.h,1)+' cm';
area+=pc.q*(pc.trap?(pc.w+pc.w2)/2:pc.w)*pc.h/10000;
var L=String.fromCharCode(65+i);pc.L=L;
tb+='<tr><td><b class="jh-let">'+L+'</b> '+pc.n+'</td><td class="n">'+pc.q+'\u00d7</td><td class="n">'+med+'</td></tr>';
dr+='<div class="jh-piece"><div class="jh-pname"><b class="jh-let">'+L+'</b> '+pc.n+' <span>'+pc.q+'\u00d7</span></div>'+pieceSvg(pc,v)+'</div>';
}
$('buildwrap').innerHTML='<div class="jh-panel"><h3>6. Medidas e plano de corte</h3>'+
'<table><tr><th>Medida</th><th class="n">Externa</th><th class="n">Interna</th></tr>'+
'<tr><td>Largura'+(n>1?' (cada c\u00e2mara por dentro)':'')+'</td><td class="n">'+fmt(We,1)+' cm</td><td class="n">'+fmt(A,1)+' cm</td></tr>'+
'<tr><td>Altura (boca + duto)</td><td class="n">'+fmt(He,1)+' cm</td><td class="n">'+fmt(Hm,1)+' + '+fmt(h,1)+' cm</td></tr>'+
'<tr><td>Profundidade total / c\u00e2mara de tr\u00e1s</td><td class="n">'+fmt(De,1)+' cm</td><td class="n">'+fmt(Di,1)+' cm</td></tr>'+
'<tr><td>Boca: profundidade / fundo quadrado</td><td class="n">'+fmt(Lc,1)+' cm</td><td class="n">'+fmt(s,1)+' \u00d7 '+fmt(s,1)+' cm</td></tr>'+
'<tr><td>Duto: 3 dutinhos por c\u00e2mara</td><td class="n">'+fmt(wsl,1)+' \u00d7 '+fmt(h,1)+' cm</td><td class="n">'+fmt(Lb,1)+' cm de comprimento</td></tr>'+
'</table><br><table><tr><th>Pe\u00e7a (MDF '+v.wood+' mm)</th><th class="n">Qtde</th><th class="n">Medida</th></tr>'+tb+
'<tr><td><b>Total de chapa</b></td><td></td><td class="n"><b>'+fmt(area,2)+' m\u00b2</b></td></tr></table>'+
'<div class="jh-hint">Ordem de montagem: tampo e fundo v\u00e3o inteiros, na largura toda da caixa. As laterais'+(n>1?' e a divis\u00f3ria':'')+' encaixam entre o tampo e o fundo, e a traseira inteira fecha por tr\u00e1s. A frente fica aberta: embaixo \u00e9 a boca (horn), em cima \u00e9 o duto. A t\u00e1bua de baixo do duto vai na largura da c\u00e2mara, a '+fmt(h,1)+' cm do tampo, da frente at\u00e9 '+fmt(Lb,1)+' cm para dentro, e as 2 travessas do duto ficam em p\u00e9 entre ela e o tampo, dividindo o duto em 3 dutinhos de '+fmt(wsl,1)+' cm. A madeira do falante ('+fmt(A,1)+' \u00d7 '+fmt(Hm,1)+' cm) vai embutida a '+fmt(Lc,1)+' cm da frente, embaixo da t\u00e1bua do duto, com o falante invertido (\u00edm\u00e3 virado para a boca). As 4 paredes da boca ligam a frente (a boca inteira, '+fmt(A,1)+' \u00d7 '+fmt(Hm,1)+' cm) ao fundo quadrado de '+fmt(s,1)+' cm em volta do furo do falante; as medidas delas s\u00e3o pela face de dentro e as bordas levam chanfro: confira no gabarito antes de cortar. O refor\u00e7o de acabamento atr\u00e1s das paredes da boca n\u00e3o entra na conta. Pe\u00e7as da mesma linha saem id\u00eanticas: d\u00e1 para cortar juntas. Acrescente a perda de serra e confira o furo do falante no manual.</div>'+
'<h3 style="margin-top:18px">Montagem (vista explodida)</h3>'+explodedSvg(We,He,De,C,P,v)+
'<div class="jh-hint">As letras s\u00e3o as mesmas da lista de pe\u00e7as.</div>'+
'<h3 style="margin-top:18px">Pe\u00e7as desenhadas (cm)</h3><div class="jh-pieces">'+dr+'<div class="jh-piece"><div class="jh-pname">Caixa montada <span>medidas por fora</span></div>'+assembledSvg(We,He,De,v)+'</div></div>'+
'</div>';$('graphwrap').innerHTML=graphs(v,len);
}

function explodedSvg(We,He,De,C,P,v){
var t=v.t,ft=v.ft,A=v.A,Hi=v.Hi,Hm=v.Hm,h=v.h,s=v.s,ws=v.ws,n=v.n,Lc=v.Lc,Lb=v.L,e=Math.max(We,He,De)*0.16,i,j,Lk={};
for(i=0;i<P.length;i++)if(!Lk[P[i].k])Lk[P[i].k]=P[i].L;
function box(x0,x1,y0,y1,z0,z1){return {base:[[x0,y0,z0],[x1,y0,z0],[x1,y1,z0],[x0,y1,z0]],T:[0,0,z1-z0]};}
var pcs=[],ch;
pcs.push({g:box(0,We,He-t,He,0,C),o:[0,e,0],L:Lk.T});
pcs.push({g:box(0,We,0,t,0,C),o:[0,-e,0],L:Lk.T});
pcs.push({g:box(0,t,t,He-t,0,C),o:[-e,0,0],L:Lk.S});
pcs.push({g:box(We-t,We,t,He-t,0,C),o:[e,0,0],L:Lk.S});
for(ch=1;ch<n;ch++){var xd=ch*(A+t);pcs.push({g:box(xd,xd+t,t,He-t,0,C),o:[0,e*0.55,0],L:Lk.CT,an:(ch===1?[xd+t/2,He-t,C*0.5]:null),dir:[-0.75,-0.66]});}
pcs.push({g:box(0,We,0,He,C,De),o:[0,0,e*1.1],L:Lk.K,an:[We*0.92,He*0.9,De]});
for(ch=0;ch<n;ch++){
var x0=t+ch*(A+t),y0=t,yd=y0+Hm,sx0=x0+(A-s)/2,sy0=y0+(Hm-s)/2,last=ch===n-1,first=ch===0;
pcs.push({g:box(x0,x0+A,y0,yd,Lc,Lc+ft),o:[0,0,-e*0.2],L:Lk.F,front:1,fz:Lc,cx:x0+A/2,cy:y0+Hm/2,an:first?[x0+A*0.08,y0+Hm*0.1,Lc]:null});
pcs.push({g:box(x0,x0+A,yd,yd+t,0,Lb),o:[0,e*0.35,-e*0.5],L:Lk.DP,an:last?[x0+A*0.9,yd+t,Lb*0.6]:null});
var xb1=x0+ws,xb2=x0+2*ws+t;
pcs.push({g:box(xb1,xb1+t,yd+t,y0+Hi,0,Lb),o:[0,e*0.35,-e*0.5],L:Lk.DT,an:first?[xb1+t/2,y0+Hi,Lb*0.2]:null});
pcs.push({g:box(xb2,xb2+t,yd+t,y0+Hi,0,Lb),o:[0,e*0.35,-e*0.5],L:Lk.DT});
var oz=[0,0,-e*0.95];
pcs.push({g:{base:[[x0,yd,0],[x0+A,yd,0],[sx0+s,sy0+s,Lc],[sx0,sy0+s,Lc]],T:[0,-t,0]},o:oz,L:Lk.HT,an:last?[x0+A*0.75,yd-t,Lc*0.2]:null});
pcs.push({g:{base:[[x0,y0,0],[x0+A,y0,0],[sx0+s,sy0,Lc],[sx0,sy0,Lc]],T:[0,t,0]},o:oz,L:Lk.HT});
pcs.push({g:{base:[[x0,y0,0],[x0,yd,0],[sx0,sy0+s,Lc],[sx0,sy0,Lc]],T:[t,0,0]},o:oz,L:Lk.HS,an:first?[x0+t,y0+Hm*0.3,Lc*0.25]:null});
pcs.push({g:{base:[[x0+A,y0,0],[x0+A,yd,0],[sx0+s,sy0+s,Lc],[sx0+s,sy0,Lc]],T:[-t,0,0]},o:oz,L:Lk.HS});
if(v.trav.m!=='none'){var bw=v.trav.bw,zc=v.trav.zc,bz0=zc-bw/2,bz1=zc+bw/2,yc=y0+Hm/2,a=x0,bb=x0+A,mm=(a+bb)/2;
if(v.trav.m==='x'){pcs.push({g:box(mm-t/2,mm+t/2,y0,y0+v.trav.vLen,bz0,bz1),o:[0,0,0],L:Lk.TV,an:last?[mm,y0+v.trav.vLen,bz1]:null});pcs.push({g:box(a,bb,yc-t/2,yc+t/2,bz0,bz1),o:[0,0,0],L:Lk.TH,an:last?[bb-A*0.15,yc,bz1]:null});}
else pcs.push({g:box(a,bb,yc-t/2,yc+t/2,bz0,bz1),o:[0,0,0],L:Lk.TH,an:last?[bb-A*0.15,yc,bz1]:null});}
}
var ca=Math.cos(0.65),sa=Math.sin(0.65),kk=0.55;
function pr(p){return [p[0]+kk*p[2]*ca,-p[1]-kk*p[2]*sa];}
var Vw=[0.42,0.4,-1],minx=1e9,miny=1e9,maxx=-1e9,maxy=-1e9;
function add(a,b){return [a[0]+b[0],a[1]+b[1],a[2]+b[2]];}
function sub(a,b){return [a[0]-b[0],a[1]-b[1],a[2]-b[2]];}
function cross(a,b){return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];}
function dot(a,b){return a[0]*b[0]+a[1]*b[1]+a[2]*b[2];}
for(i=0;i<pcs.length;i++){
var pc=pcs[i],B=[],Tp=[],nb=pc.g.base.length,cc=[0,0,0];
for(j=0;j<nb;j++){B.push(add(pc.g.base[j],pc.o));Tp.push(add(B[j],pc.g.T));}
for(j=0;j<nb;j++){cc=add(cc,B[j]);cc=add(cc,Tp[j]);}
cc=[cc[0]/(2*nb),cc[1]/(2*nb),cc[2]/(2*nb)];
var F=[B,Tp.slice()];
for(j=0;j<nb;j++){var q=(j+1)%nb;F.push([B[j],B[q],Tp[q],Tp[j]]);}
pc.vis=[];
for(j=0;j<F.length;j++){
var f=F[j],nn=cross(sub(f[1],f[0]),sub(f[2],f[0])),fc=[0,0,0],m;
for(m=0;m<f.length;m++)fc=add(fc,f[m]);fc=[fc[0]/f.length,fc[1]/f.length,fc[2]/f.length];
if(dot(nn,sub(fc,cc))<0)nn=[-nn[0],-nn[1],-nn[2]];
var lenn=Math.sqrt(dot(nn,nn))||1;nn=[nn[0]/lenn,nn[1]/lenn,nn[2]/lenn];
if(dot(nn,Vw)<=0.001)continue;
var sh=nn[1]>0.5?'#5d7a92':(nn[2]<-0.5?'#46627a':'#33495c');
var pts=[];for(m=0;m<f.length;m++){var q2=pr(f[m]);pts.push(q2);if(q2[0]<minx)minx=q2[0];if(q2[0]>maxx)maxx=q2[0];if(q2[1]<miny)miny=q2[1];if(q2[1]>maxy)maxy=q2[1];}
pc.vis.push({pts:pts,sh:sh});
}
pc.key=cc[2]-0.42*cc[0]-0.4*cc[1];
var lp=pc.an?pr(add(pc.an,pc.o)):(pc.front?pr([pc.lx,pc.ly,pc.o[2]]):pr(add(cc,[pc.o[0]*0.75,pc.o[1]*0.75,pc.o[2]*0.75])));pc.lp=lp;
if(!pc.an&&lp[0]-e*0.2<minx)minx=lp[0]-e*0.2;if(lp[0]+e*0.2>maxx)maxx=lp[0]+e*0.2;if(lp[1]-e*0.2<miny)miny=lp[1]-e*0.2;if(lp[1]+e*0.2>maxy)maxy=lp[1]+e*0.2;
}
pcs.sort(function(a,b){return b.key-a.key;});
var LEAD={},cxm=(minx+maxx)/2,cym=(miny+maxy)/2,fe=Math.max(maxx-minx,maxy-miny)/30,placed=[],ii,pq;
for(ii=0;ii<pcs.length;ii++){pq=pcs[ii];if(pq.an)LEAD[pq.L]=1;}
for(ii=0;ii<pcs.length;ii++){pq=pcs[ii];if(!pq.an&&!LEAD[pq.L]&&pq.L)placed.push(pq.lp);}
for(ii=0;ii<pcs.length;ii++){pq=pcs[ii];if(!pq.an)continue;
var dx=pq.dir?pq.dir[0]:pq.lp[0]-cxm,dy=pq.dir?pq.dir[1]:pq.lp[1]-cym,dl=Math.sqrt(dx*dx+dy*dy)||1;dx/=dl;dy/=dl;
var dist=fe*2.6,lx2,ly2,tries=0,ok;
do{lx2=pq.lp[0]+dx*dist;ly2=pq.lp[1]+dy*dist;ok=true;for(var pp=0;pp<placed.length;pp++){var ex=placed[pp][0]-lx2,ey=placed[pp][1]-ly2;if(ex*ex+ey*ey<Math.pow(fe*1.9,2)){ok=false;break;}}dist+=fe*1.2;tries++;}while(!ok&&tries<8);
pq.lab=[lx2,ly2];placed.push(pq.lab);
if(lx2-fe<minx)minx=lx2-fe;if(lx2+fe>maxx)maxx=lx2+fe;if(ly2-fe<miny)miny=ly2-fe;if(ly2+fe>maxy)maxy=ly2+fe;}
var pad=Math.max(maxx-minx,maxy-miny)*0.04,W=maxx-minx+pad*2,H=maxy-miny+pad*2,sw=Math.max(W,H)/400,fs=Math.max(W,H)/30;
var g='<svg viewBox="'+(minx-pad)+' '+(miny-pad)+' '+W+' '+H+'" style="max-height:420px;margin:6px 0" xmlns="http://www.w3.org/2000/svg">',lab='',seen={};
for(i=0;i<pcs.length;i++){
for(j=0;j<pcs[i].vis.length;j++){
var fv=pcs[i].vis[j],d='';
for(var m2=0;m2<fv.pts.length;m2++)d+=(m2?' ':'')+fv.pts[m2][0].toFixed(2)+','+fv.pts[m2][1].toFixed(2);
g+='<polygon points="'+d+'" fill="'+fv.sh+'" stroke="#9fd3ff" stroke-width="'+sw+'" stroke-linejoin="round"/>';
}
if(pcs[i].front){var c0=pr([pcs[i].cx,pcs[i].cy,(pcs[i].fz||0)+pcs[i].o[2]]);g+='<circle cx="'+c0[0]+'" cy="'+c0[1]+'" r="'+v.size*2.54*0.46+'" fill="#0c1520" stroke="#42b8ff" stroke-width="'+sw*1.5+'"/>';}
if(LEAD[pcs[i].L]&&!pcs[i].an)continue;
var key=pcs[i].an?pcs[i].L+'#lead':pcs[i].L+'@'+Math.round(pcs[i].lp[0]/(fs*2))+'_'+Math.round(pcs[i].lp[1]/(fs*2));
if(!seen[key]&&pcs[i].L){seen[key]=1;var cx=pcs[i].lp[0],cy=pcs[i].lp[1];
if(pcs[i].an){lab+='<line x1="'+cx+'" y1="'+cy+'" x2="'+pcs[i].lab[0]+'" y2="'+pcs[i].lab[1]+'" stroke="#ffd54a" stroke-width="'+sw*1.4+'"/><circle cx="'+cx+'" cy="'+cy+'" r="'+sw*2.2+'" fill="#ffd54a"/>';cx=pcs[i].lab[0];cy=pcs[i].lab[1];}
lab+='<circle cx="'+cx+'" cy="'+cy+'" r="'+fs*0.75+'" fill="#087fd4" stroke="#fff" stroke-width="'+sw+'"/><text x="'+cx+'" y="'+(cy+fs*0.35)+'" fill="#fff" font-size="'+fs+'" font-weight="bold" text-anchor="middle" font-family="Arial,sans-serif">'+pcs[i].L+'</text>';}
}
return g+lab+'</svg>';
}

function hornFront(v,pr,sw,fs){
var t=v.t,A=v.A,Hm=v.Hm,Hi=v.Hi,h=v.h,s=v.s,ws=v.ws,g='',ch,j,d=v.size*2.54*0.92;
function Q(x,y){var q=pr([x,y,0]);return q[0].toFixed(2)+','+q[1].toFixed(2);}
function pol(pts,fill,st,w){var o='';for(var i=0;i<pts.length;i++)o+=(i?' ':'')+Q(pts[i][0],pts[i][1]);return '<polygon points="'+o+'" fill="'+fill+'" stroke="'+(st||'none')+'" stroke-width="'+(w||sw)+'" stroke-linejoin="round"/>';}
for(ch=0;ch<v.n;ch++){
var x0=t+ch*(A+t),y0=t,yd=y0+Hm,sx0=x0+(A-s)/2,sy0=y0+(Hm-s)/2;
var o=[[x0,y0],[x0+A,y0],[x0+A,yd],[x0,yd]],r=[[sx0,sy0],[sx0+s,sy0],[sx0+s,sy0+s],[sx0,sy0+s]];
g+=pol(o,'#05080a','#9fd3ff',sw);
g+=pol([o[0],o[1],r[1],r[0]],'#5d7488');
g+=pol([o[3],o[2],r[2],r[3]],'#2a3b4b');
g+=pol([o[0],o[3],r[3],r[0]],'#1b2936');
g+=pol([o[1],o[2],r[2],r[1]],'#22323f');
g+=pol(r,'#24384a','#9fd3ff',sw);
var cc=pr([x0+A/2,y0+Hm/2,0]),dd=Math.min(d,s*0.96);
g+='<circle cx="'+cc[0]+'" cy="'+cc[1]+'" r="'+dd/2+'" fill="#4a5f72" stroke="#9fd3ff" stroke-width="'+sw*1.2+'"/>';
g+='<circle cx="'+cc[0]+'" cy="'+cc[1]+'" r="'+dd*0.42+'" fill="#2c3d4d" stroke="#7d93a6" stroke-width="'+sw+'"/>';
g+='<circle cx="'+cc[0]+'" cy="'+cc[1]+'" r="'+dd*0.27+'" fill="#3a4d5e" stroke="#9fd3ff" stroke-width="'+sw+'"/>';
g+='<circle cx="'+cc[0]+'" cy="'+cc[1]+'" r="'+dd*0.16+'" fill="#526575" stroke="#9fd3ff" stroke-width="'+sw*0.7+'"/>';
g+='<circle cx="'+cc[0]+'" cy="'+cc[1]+'" r="'+dd*0.06+'" fill="#05080a"/>';
g+=pol([[x0,yd],[x0+A,yd],[x0+A,yd+t],[x0,yd+t]],'#62f0a0','#62f0a0',sw*0.5);
for(j=0;j<3;j++){var xa=x0+j*(ws+t);g+=pol([[xa,yd+t],[xa+ws,yd+t],[xa+ws,y0+Hi],[xa,y0+Hi]],'#020405','#42d4ff',sw*1.6);
if(j<2)g+=pol([[xa+ws,yd+t],[xa+ws+t,yd+t],[xa+ws+t,y0+Hi],[xa+ws,y0+Hi]],'#62f0a0','#62f0a0',sw*0.5);}
}
return g;
}
function assembledSvg(We,He,De,v){
var ca=Math.cos(0.6),sa=Math.sin(0.6),kk=0.5,i;
function pr(p){return [p[0]+kk*p[2]*ca,-p[1]-kk*p[2]*sa];}
function poly(pts,fill){var d='';for(var j=0;j<pts.length;j++){var q=pr(pts[j]);d+=(j?' ':'')+q[0].toFixed(2)+','+q[1].toFixed(2);}return '<polygon points="'+d+'" fill="'+fill+'" stroke="#9fd3ff" stroke-width="'+sw+'" stroke-linejoin="round"/>';}
var all=[[0,0,0],[We,0,0],[We,He,0],[0,He,0],[0,He,De],[We,He,De],[We,0,De]],minx=1e9,miny=1e9,maxx=-1e9,maxy=-1e9;
for(i=0;i<all.length;i++){var q=pr(all[i]);minx=Math.min(minx,q[0]);maxx=Math.max(maxx,q[0]);miny=Math.min(miny,q[1]);maxy=Math.max(maxy,q[1]);}
var m=Math.max(maxx-minx,maxy-miny),sw=m/300,fs=m/15,padx=Math.max(m*0.17,(We*1.5-(maxx-minx))/2),pad=m*0.17;
var g='<svg viewBox="'+(minx-padx)+' '+(miny-pad)+' '+(maxx-minx+padx*2)+' '+(maxy-miny+pad+fs*4)+'" xmlns="http://www.w3.org/2000/svg">';
var sh0=pr([We/2,0,De/2]);g+='<ellipse cx="'+sh0[0]+'" cy="'+(pr([0,0,0])[1]+fs*0.15)+'" rx="'+((maxx-minx)*0.55)+'" ry="'+fs*0.35+'" fill="#000" opacity="0.45"/>';
g+=poly([[We,0,0],[We,He,0],[We,He,De],[We,0,De]],'#33495c');
g+=poly([[0,He,0],[We,He,0],[We,He,De],[0,He,De]],'#5d7a92');
g+=poly([[0,0,0],[We,0,0],[We,He,0],[0,He,0]],'#46627a');
g+=hornFront(v,pr,sw,fs);
var tx='fill="#dbe9f3" font-size="'+fs+'" font-family="Arial,sans-serif" text-anchor="middle"';
function lab(a,b,off,txt,rot){var p1=pr(a),p2=pr(b),mx=(p1[0]+p2[0])/2+off[0],my=(p1[1]+p2[1])/2+off[1];var r=rot?Math.atan2(p2[1]-p1[1],p2[0]-p1[0])*180/Math.PI:0;if(r>90)r-=180;if(r<-90)r+=180;return '<text x="'+mx+'" y="'+my+'" '+tx+(r?' transform="rotate('+r.toFixed(1)+' '+mx+' '+my+')"':'')+'>'+txt+'</text>';}
function nm(t){return '<tspan font-size="'+(fs*0.62)+'" fill="#9fd3ff"> '+t+'</tspan>';}
g+=lab([0,0,0],[We,0,0],[0,fs*1.3],fmt(We,1)+nm('largura'),0);
g+='<text x="'+(pr([0,He/2,0])[0]-fs*0.6)+'" y="'+pr([0,He/2,0])[1]+'" '+tx+' transform="rotate(-90 '+(pr([0,He/2,0])[0]-fs*0.6)+' '+pr([0,He/2,0])[1]+')">'+fmt(He,1)+nm('altura')+'</text>';
g+=lab([We,0,0],[We,0,De],[fs*0.9,fs*0.6],fmt(De,1)+nm('profundidade'),1);
var vbx=minx-padx,vbw=maxx-minx+padx*2,bfs=Math.min(fs*0.55,vbw/52),by=pr([0,0,0])[1]+fs*2.4;
g+='<text x="'+(vbx+vbw/2)+'" y="'+by+'" fill="#9fd3ff" font-size="'+bfs+'" font-family="Arial,sans-serif" text-anchor="middle">duto em cima: 3 dutinhos de '+fmt(v.ws,1)+' \u00d7 '+fmt(v.h,1)+' cm por c\u00e2mara, '+fmt(v.L,1)+' cm de comprimento</text>';
g+='<text x="'+(vbx+vbw/2)+'" y="'+(by+bfs*1.4)+'" fill="#9fd3ff" font-size="'+bfs+'" font-family="Arial,sans-serif" text-anchor="middle">boca '+fmt(v.Lc,1)+' cm (toca em '+fmt(v.cf,0)+' Hz) \u00b7 falante invertido no fundo da boca</text>';
return g+'</svg>';
}

function pieceSvg(pc,v){
var W=pc.trap?Math.max(pc.w,pc.w2):pc.w,H=pc.h,m=Math.max(W,H),pad=m*0.16,sw=m/220,fs=m/13;
var g='<svg viewBox="0 0 '+(W+pad*2)+' '+(H+pad*2)+'" xmlns="http://www.w3.org/2000/svg">';
var x0=pad,y0=pad;
if(pc.trap){var d1=(W-pc.w)/2,d2=(W-pc.w2)/2;
g+='<polygon points="'+(x0+d1)+','+y0+' '+(x0+d1+pc.w)+','+y0+' '+(x0+d2+pc.w2)+','+(y0+H)+' '+(x0+d2)+','+(y0+H)+'" fill="#24384a" stroke="#9fd3ff" stroke-width="'+sw+'"/>';
}else{
g+='<rect x="'+x0+'" y="'+y0+'" width="'+W+'" height="'+H+'" fill="#24384a" stroke="#9fd3ff" stroke-width="'+sw+'"/>';
}
if(pc.front)g+='<circle cx="'+(x0+W/2)+'" cy="'+(y0+H/2)+'" r="'+Math.min(v.size*2.54*0.46,H*0.47)+'" fill="#0c1520" stroke="#42b8ff" stroke-width="'+sw*1.5+'"/>';
var tx='fill="#dbe9f3" font-size="'+fs+'" text-anchor="middle" font-family="Arial,sans-serif"';
function nm(t){return t?'<tspan font-size="'+(fs*0.62)+'" fill="#9fd3ff"> '+t+'</tspan>':'';}
g+='<text x="'+(x0+W/2)+'" y="'+(pad*0.68)+'" '+tx+'>'+fmt(pc.w,1)+nm(pc.dw)+'</text>';
if(pc.trap)g+='<text x="'+(x0+W/2)+'" y="'+(y0+H+pad*0.8)+'" '+tx+'>'+fmt(pc.w2,1)+nm(pc.dw2)+'</text>';
g+='<text x="'+(pad*0.62)+'" y="'+(y0+H/2)+'" '+tx+' transform="rotate(-90 '+(pad*0.62)+' '+(y0+H/2)+')">'+fmt(H,1)+nm(pc.dh)+'</text>';
return g+'</svg>';
}

function graphs(v,len){
var head='<div class="jh-panel"><h3>7. Curva de resposta e excurs\u00e3o do cone</h3>';
var fs=num('fs'),qts=num('qts'),vas=num('vas'),qes=num('qes'),n=v.qty;
if(!(fs>0&&qts>0&&vas>0))return head+'<div class="jh-hint">Preencha Fs, Qts e Vas na parte 1 para ver os gr\u00e1ficos.</div></div>';
var qesEst=!(qes>0&&qes>qts);
if(qesEst)qes=qts*6/(6-qts);
var rho=1.18,c=343,Vb=v.net/1000/n,Vs=vas/1000,ws=2*Math.PI*fs,wb=2*Math.PI*v.fb;
var h=v.fb/fs,al=Vs/Vb,QL=7,T0=1/Math.sqrt(ws*wb),Tb=1/wb;
var a1=(QL+h*qts)/(Math.sqrt(h)*QL*qts),a2=(h+(al+1+h*h)*qts*QL)/(h*qts*QL),a3=(h*QL+qts)/(Math.sqrt(h)*qts*QL);
var eta=4*Math.PI*Math.PI*Math.pow(fs,3)*Vs/(Math.pow(c,3)*qes);
var spl1=112+10*Math.log(eta)/Math.LN10+10*Math.log(n)/Math.LN10;
var ref=spl1+10*Math.log(v.power)/Math.LN10;
var sd=(v.sd>0?v.sd:Math.PI*Math.pow(0.41*v.size*2.54,2))/10000;
var Cms=Vs/(rho*c*c*sd*sd);
var X0=Math.sqrt(v.power*Cms/(ws*qes))*1000*Math.SQRT2;
var xl=v.xmax*2;
var R=[],X=[],F=[],R0=[],X0s=[],RC=[],REL=[],REL0=[],f,i,maxX=0,fMaxX=0,maxXabove=0,f3=0;
var hpon=$('hpon').checked,lpon=$('lpon').checked,hpf=num('hpf'),lpf=num('lpf'),hpn=num('hps')/6,lpn=num('lps')/6;
if(hpon&&!(hpf>0))hpon=false;if(lpon&&!(lpf>0))lpon=false;
for(i=0;i<=140;i++){
f=10*Math.pow(40,i/140);F.push(f);
var w=2*Math.PI*f,x=w*T0;
var re=Math.pow(x,4)-a2*x*x+1,im=-a1*Math.pow(x,3)+a3*x;
var den=Math.sqrt(re*re+im*im);
var g=Math.pow(x,4)/den;
var spl=ref+20*Math.log(g)/Math.LN10;
var y=w*Tb,nr=1-y*y,ni=y/QL;
var xd=X0*Math.sqrt(nr*nr+ni*ni)/den;
var hf=1;
if(hpon)hf/=Math.sqrt(1+Math.pow(hpf/f,2*hpn));
if(lpon)hf/=Math.sqrt(1+Math.pow(f/lpf,2*lpn));
R0.push(spl);X0s.push(xd);REL0.push(spl-ref);
spl+=20*Math.log(hf)/Math.LN10;xd*=hf;
R.push(spl);X.push(xd);REL.push(spl-ref);
/* Ganho do carro: ~12 dB/oitava abaixo de 60 Hz, at\u00e9 +24 dB (m\u00e9dia de carros de passeio) */
var cg=Math.min(10*Math.log(1+Math.pow(60/f,4))/Math.LN10,24);
RC.push(spl+cg);
if(xd>maxX){maxX=xd;fMaxX=f;}
if(f>=v.fb&&xd>maxXabove)maxXabove=xd;
}
var top=-1e9;for(i=0;i<R0.length;i++)if(F[i]>40&&F[i]<200&&R0[i]>top)top=R0[i];
for(i=0;i<R0.length;i++)if(R0[i]>=top-3){f3=F[i];break;}
var pk=-1e9,fpk=0;for(i=0;i<R.length;i++)if(F[i]<=200&&REL[i]>pk){pk=REL[i];fpk=F[i];}
var pkc=-1e9,fpkc=0;for(i=0;i<RC.length;i++)if(F[i]<=200&&RC[i]>pkc){pkc=RC[i];fpkc=F[i];}
function xc(x){return x<=v.xmax?'':(x<=xl?'jh-warn':'jh-bad');}
var note='<div class="jh-hint">Resposta relativa: 0 dB \u00e9 o n\u00edvel normal do falante; acima disso \u00e9 ganho, abaixo \u00e9 perda. "No carro" soma um ganho de cabine t\u00edpico (cerca de 12 dB por oitava abaixo de 60 Hz); cada carro \u00e9 diferente. Cada falante com '+fmt(v.power,0)+' W RMS cont\u00ednuos, o pior caso: com m\u00fasica a excurs\u00e3o real \u00e9 menor'+(qesEst?'. Qes n\u00e3o informado: estimado em '+fmt(qes,2)+' pelo Qts':'')+'.</div>';
var filt=hpon||lpon,al2='';
var fw=(hpon&&lpon&&lpf<hpf*1.6)?'<div class="jh-alerts"><div>O HPF ('+fmt(hpf,0)+' Hz) e o LPF ('+fmt(lpf,0)+' Hz) est\u00e3o muito pr\u00f3ximos: sobra uma faixa estreita de grave. O normal \u00e9 o HPF abaixo da sintonia ('+fmt(v.fb,0)+' Hz) e o LPF entre uns 80 e 120 Hz.</div></div>':'';
var below=fMaxX<v.fb;
var fix=below?(hpon?'Suba a frequ\u00eancia do HPF ou use uma inclina\u00e7\u00e3o maior.':'Ligue o HPF na parte 5, come\u00e7ando em uns '+fmt(v.fb*0.85,0)+' Hz.'):'Use menos pot\u00eancia ou uma caixa um pouco menor.';
if(maxX>xl)al2='<div class="jh-alerts"><div class="jh-red">O cone chega a '+fmt(maxX,1)+' mm perto de '+fmt(fMaxX,0)+' Hz, acima do limite mec\u00e2nico estimado (cerca de '+fmt(xl,0)+' mm, o dobro do Xmax). Risco de danificar o falante. '+fix+'</div></div>';
else if(maxX>v.xmax)al2='<div class="jh-alerts"><div>O cone chega a '+fmt(maxX,1)+' mm perto de '+fmt(fMaxX,0)+' Hz: passa do Xmax ('+fmt(v.xmax,1)+' mm), mas fica abaixo do limite mec\u00e2nico estimado (cerca de '+fmt(xl,0)+' mm). N\u00e3o estraga o falante; s\u00f3 aumenta um pouco a distor\u00e7\u00e3o nessa faixa na pot\u00eancia m\u00e1xima. '+(below?fix:'')+'</div></div>';
else if(hpon)al2='<div class="jh-alerts"><div style="background:#102a25;border-color:#236d52;color:#b5f5d0">Com o HPF em '+fmt(hpf,0)+' Hz, o cone fica abaixo do Xmax em todas as frequ\u00eancias (m\u00e1ximo de '+fmt(maxX,1)+' mm).</div></div>';
return head+'<div class="jh-results" style="margin-top:0;margin-bottom:12px">'+
card('Pico da resposta',(pk>=0?'+':'')+fmt(pk,1)+' dB em '+fmt(fpk,0)+' Hz')+
card('Pico no carro (SPL a 1 m)',fmt(pkc,0)+' dB em '+fmt(fpkc,0)+' Hz')+
card('Corte de \u22123 dB (F3)',fmt(f3,1)+' Hz')+
card('Excurs\u00e3o m\u00e1xima'+(filt?' (com filtros)':''),fmt(maxX,1)+' mm',xc(maxX))+
'</div>'+
chart(F,REL,{t:'Resposta de frequ\u00eancia (relativa, dB)',col:'#42b8ff',fb:v.fb,Y0:filt?REL0:null,mode:'rel'})+
chart(F,RC,{t:'SPL no carro (dB a 1 m)',col:'#c58cff',fb:v.fb,mode:'spl'})+
chart(F,X,{t:'Excurs\u00e3o do cone (mm)',col:'#62f0a0',fb:v.fb,Y0:filt?X0s:null,mode:'exc',xmax:v.xmax})+al2+fw+note+'</div>';
}

function chart(F,Y,o){
var W=600,H=250,ml=44,mr=12,mt=28,mb=30,pw=W-ml-mr,ph=H-mt-mb,i,yv;
var ymax=-1e9,ymin=1e9,YY=o.Y0||Y;for(i=0;i<YY.length;i++){if(YY[i]>ymax)ymax=YY[i];if(YY[i]<ymin)ymin=YY[i];}
var step;
if(o.mode==='exc'){ymin=0;ymax=Math.max(ymax,o.xmax)*1.15;step=ymax>40?10:(ymax>16?5:2);}
else if(o.mode==='rel'){ymin=-24;ymax=Math.max(12,Math.ceil((ymax+1)/3)*3);step=3;}
else{ymax=Math.ceil(ymax/10)*10+5;ymin=ymax-50;step=10;}
function px(f){return ml+pw*Math.log(f/10)/Math.log(40);}
function py(y){return mt+ph*(1-(Math.max(Math.min(y,ymax),ymin)-ymin)/(ymax-ymin));}
var tx='font-family="Arial,sans-serif" font-size="11"';
var g='<svg viewBox="0 0 '+W+' '+H+'" style="max-height:none;margin-bottom:10px" xmlns="http://www.w3.org/2000/svg">';
g+='<text x="'+ml+'" y="16" fill="#dbe9f3" font-size="13" font-weight="bold" font-family="Arial,sans-serif">'+o.t+'</text>';
var ticks=[10,20,30,50,70,100,200,400];
for(i=0;i<ticks.length;i++){var x=px(ticks[i]);g+='<line x1="'+x+'" y1="'+mt+'" x2="'+x+'" y2="'+(mt+ph)+'" stroke="#304456" stroke-width="1"/><text x="'+x+'" y="'+(H-10)+'" fill="#aebfcd" '+tx+' text-anchor="'+(i===ticks.length-1?'end':'middle')+'">'+ticks[i]+'</text>';}
for(yv=Math.ceil(ymin/step)*step;yv<=ymax;yv+=step){var y=py(yv),hl=(o.mode==='rel'&&(yv===0||yv===3||yv===6));
g+='<line x1="'+ml+'" y1="'+y+'" x2="'+(ml+pw)+'" y2="'+y+'" stroke="'+(hl?(yv===0?'#9fb3c4':'#4f6b82'):'#304456')+'" stroke-width="'+(yv===0&&o.mode==='rel'?1.5:1)+'"/><text x="'+(ml-6)+'" y="'+(y+4)+'" fill="'+(hl?'#dbe9f3':'#aebfcd')+'" '+tx+' text-anchor="end">'+(o.mode==='rel'&&yv>0?'+':'')+Math.round(yv)+'</text>';}
var fx=px(o.fb);g+='<line x1="'+fx+'" y1="'+mt+'" x2="'+fx+'" y2="'+(mt+ph)+'" stroke="#ffd54a" stroke-dasharray="4 4" stroke-width="1.2"/><text x="'+(fx+4)+'" y="'+(mt+12)+'" fill="#ffd54a" '+tx+'>Fb '+fmt(o.fb,0)+' Hz</text>';
if(o.mode==='exc'){
var ly=py(o.xmax);g+='<line x1="'+ml+'" y1="'+ly+'" x2="'+(ml+pw)+'" y2="'+ly+'" stroke="#ffd54a" stroke-dasharray="6 4" stroke-width="1.5"/><text x="'+(ml+pw-4)+'" y="'+(ly-5)+'" fill="#ffd54a" '+tx+' text-anchor="end">Xmax '+fmt(o.xmax,1)+' mm</text>';
if(o.xmax*2<=ymax){var l2=py(o.xmax*2);g+='<line x1="'+ml+'" y1="'+l2+'" x2="'+(ml+pw)+'" y2="'+l2+'" stroke="#ff7b7b" stroke-dasharray="6 4" stroke-width="1.5"/><text x="'+(ml+pw-4)+'" y="'+(l2-5)+'" fill="#ff7b7b" '+tx+' text-anchor="end">Limite mec\u00e2nico estimado '+fmt(o.xmax*2,0)+' mm</text>';}
}
var d='';
if(o.Y0){for(i=0;i<F.length;i++)d+=(i?'L':'M')+px(F[i]).toFixed(1)+' '+py(o.Y0[i]).toFixed(1);g+='<path d="'+d+'" fill="none" stroke="#7d8e9c" stroke-width="1.5" stroke-dasharray="5 4"/>';d='';}
for(i=0;i<F.length;i++)d+=(i?'L':'M')+px(F[i]).toFixed(1)+' '+py(Y[i]).toFixed(1);
g+='<path d="'+d+'" fill="none" stroke="'+o.col+'" stroke-width="2.5"/>';
return g+'</svg>';
}

function drawFilt(){
var sv=$('fscreen');if(!sv)return;
var W=600,H=120,ml=8,mr=8,mt=10,mb=20,pw=W-ml-mr,ph=H-mt-mb,i,d='';
var hpon=$('hpon').checked,lpon=$('lpon').checked,hpf=num('hpf'),lpf=num('lpf'),hpn=num('hps')/6,lpn=num('lps')/6;
function px(f){return ml+pw*Math.log(f/10)/Math.log(50);}
function py(db){return mt+ph*Math.min(-db,36)/36;}
var g='';
var tk=[10,20,30,50,100,200,500];
for(i=0;i<tk.length;i++){var x=px(tk[i]);g+='<line x1="'+x+'" y1="'+mt+'" x2="'+x+'" y2="'+(mt+ph)+'" stroke="#1d4a37"/><text x="'+x+'" y="'+(H-6)+'" fill="#5fae86" font-size="11" text-anchor="'+(i===0?'start':(i===tk.length-1?'end':'middle'))+'" font-family="Arial,sans-serif">'+tk[i]+'</text>';}
for(i=0;i<=3;i++){var y=py(-i*12);g+='<line x1="'+ml+'" y1="'+y+'" x2="'+(ml+pw)+'" y2="'+y+'" stroke="#1d4a37"/>';}
for(i=0;i<=160;i++){var f=10*Math.pow(50,i/160),h=1;
if(hpon&&hpf>0)h/=Math.sqrt(1+Math.pow(hpf/f,2*hpn));
if(lpon&&lpf>0)h/=Math.sqrt(1+Math.pow(f/lpf,2*lpn));
d+=(i?'L':'M')+px(f).toFixed(1)+' '+py(20*Math.log(h)/Math.LN10).toFixed(1);}
g+='<path d="'+d+' L'+px(500)+' '+(mt+ph)+' L'+px(10)+' '+(mt+ph)+'Z" fill="rgba(98,240,160,.15)"/>';
g+='<path d="'+d+'" fill="none" stroke="#62f0a0" stroke-width="2.5"/>';
var fb=num('fb');if(fb>0){var fx=px(fb);g+='<line x1="'+fx+'" y1="'+mt+'" x2="'+fx+'" y2="'+(mt+ph)+'" stroke="#ffd54a" stroke-dasharray="4 4"/><text x="'+(fx+4)+'" y="'+(mt+12)+'" fill="#ffd54a" font-size="11" font-family="Arial,sans-serif">Fb '+fmt(fb,0)+'</text>';}
if(hpon)g+='<text x="'+px(hpf)+'" y="'+(mt+ph-6)+'" fill="#c9ffe2" font-size="11" text-anchor="middle" font-family="Arial,sans-serif">HPF '+fmt(hpf,0)+'</text>';
if(lpon)g+='<text x="'+px(lpf)+'" y="'+(mt+ph-6)+'" fill="#c9ffe2" font-size="11" text-anchor="middle" font-family="Arial,sans-serif">LPF '+fmt(lpf,0)+'</text>';
if(!hpon&&!lpon)g+='<text x="'+(W/2)+'" y="'+(mt+ph/2+20)+'" fill="#5fae86" font-size="13" text-anchor="middle" font-family="Arial,sans-serif">Filtros desligados \u2014 aperte ON no HPF ou no LPF</text>';
sv.innerHTML=g;
}
function suggest(){
var mode=$('sugmode').value,spl=$('style').value==='spl',qty=num('qty'),size=num('size'),vb,fb,msg='',warn='';
if(!(qty>=1)){qty=1;}
if(!(size>0)){$('sugmsg').innerHTML='<span style="color:#ffb2aa">Preencha o di\u00e2metro do falante (polegadas) na parte 1.</span>';return;}
if(mode==='params'){
var fs=num('fs'),qts=num('qts'),vas=num('vas');
if(!(fs>0&&qts>0&&vas>0)){$('sugmsg').innerHTML='<span style="color:#ffb2aa">Preencha Fs, Qts e Vas na parte 1 (est\u00e3o no manual do falante) ou escolha "Sugerir pelo tamanho do falante".</span>';return;}
var vflat=15*vas*Math.pow(qts,2.87),fflat=0.42*fs*Math.pow(qts,-0.9);
var tb0={8:20,10:35,12:55,15:85,18:140},ks=[8,10,12,15,18],ref=tb0[18],k;
for(k=0;k<ks.length;k++)if(size<=ks[k]){ref=tb0[ks[k]];break;}
var ebp=fs/qts;
if(qts>0.6||vflat>ref*2){
/* Falante de Qts alto (feito para caixa pequena): a f\u00f3rmula cl\u00e1ssica exagera o volume. Usa regra pr\u00e1tica pelo Vas e pelo tamanho. */
var vp=Math.min(ref,vas*(qts>0.6?1:1.4));
if(spl){vb=vp*0.9;fb=Math.min(Math.max(fs*1.4,40),55);}
else{vb=vp*1.1;fb=Math.min(Math.max(fs*0.9,30),36);}
vb*=qty;
msg='Base: regra pr\u00e1tica de som automotivo pelo Vas e pelo tamanho do falante.';
warn='Esse falante tem Qts '+fmt(qts,2)+' e foi feito para caixa pequena. A f\u00f3rmula cl\u00e1ssica de caixa dutada daria uns '+fmt(vflat*qty,0)+' litros, o que n\u00e3o faz sentido no carro, por isso usamos a regra pr\u00e1tica. Se quiser grave mais seco, uma caixa selada tamb\u00e9m funciona bem com ele.';
}else{
if(spl){vb=vflat*0.75;fb=Math.min(Math.max(fflat*1.45,35),50);}
else{vb=vflat;fb=Math.min(Math.max(fflat,28),40);}
vb*=qty;
msg='Base: alinhamento de Thiele-Small (Vb = 15 \u00d7 Vas \u00d7 Qts^2,87; Fb = 0,42 \u00d7 Fs \u00d7 Qts^-0,9)'+(spl?', com caixa 25% menor e sintonia mais alta para mais press\u00e3o no carro.':', ajustado para som mais linear.');
if(ebp<50)warn='Fs/Qts = '+fmt(ebp,0)+': esse falante tende a se dar bem tamb\u00e9m em caixa selada.';
}
}else{
var tbl={8:20,10:35,12:55,15:85,18:140},keys=[8,10,12,15,18],base=null,i;
for(i=0;i<keys.length;i++)if(size<=keys[i]){base=tbl[keys[i]];break;}
if(base===null)base=tbl[18];
vb=base*(spl?0.9:1.1)*qty;fb=spl?42:33;
msg='Base: m\u00e9dia pr\u00e1tica para falante de '+size+'" em som automotivo. \u00c9 um ponto de partida: com os par\u00e2metros do manual a sugest\u00e3o fica melhor.';
}
vb=Math.round(vb*10)/10;fb=Math.round(fb*10)/10;
$('net').value=vb;$('fb').value=fb;
$('sugmsg').innerHTML='<b style="color:#62f0a0">Sugest\u00e3o: '+fmt(vb,1)+' litros l\u00edquidos, sintonia de '+fmt(fb,1)+' Hz.</b> '+msg+(warn?' <span style="color:#ffd54a">'+warn+'</span>':'')+' Os campos abaixo foram preenchidos e voc\u00ea ainda pode ajustar.';
calc();
}
$('suggest').addEventListener('click',suggest);
['hpon','lpon','hpf','hps','lpf','lps'].forEach(function(id){$(id).addEventListener('change',function(){drawFilt();if(started)calc();});$(id).addEventListener('input',drawFilt);});
$('fb').addEventListener('input',drawFilt);
$('trav').addEventListener('change',function(){if(started)calc();});
drawFilt();
$('calculate').addEventListener('click',calc);
calc();
}
if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',init);}else{init();}
})();

