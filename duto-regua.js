/* Jholsom - duto-regua.js */
(function(){var s=document.createElement("style");s.textContent="\n#jholsom-boxcalc-v2{box-sizing:border-box;display:block;width:100%;max-width:1480px;position:relative;margin:20px auto;padding:24px;background:#101923;color:#f3f7fb;border-radius:16px;font:15px Arial,sans-serif;line-height:1.5;clear:both}\n#jholsom-boxcalc-v2 *{box-sizing:border-box}\n#jholsom-boxcalc-v2 h2{font-size:27px;margin:0 0 8px;color:#fff}\n#jholsom-boxcalc-v2 h3{font-size:18px;color:#dcefff;margin:0 0 14px}\n#jholsom-boxcalc-v2 p{color:#b8c9d5;margin:0 0 16px}\n#jholsom-boxcalc-v2 .jh-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;align-items:start}\n#jholsom-boxcalc-v2 .jh-panel{background:#1b2936;border:1px solid #304456;border-radius:12px;padding:18px;margin:14px 0;min-width:0}\n#jholsom-boxcalc-v2 label{display:block;font-weight:600;font-size:13px;color:#dbe9f3;margin-bottom:5px}\n#jholsom-boxcalc-v2 input,#jholsom-boxcalc-v2 select{display:block;width:100%;min-width:0;height:43px;border:1px solid #506579;border-radius:8px;background:#0c1520;color:#fff;padding:9px;font:inherit}\n#jholsom-boxcalc-v2 input:focus,#jholsom-boxcalc-v2 select:focus{outline:2px solid #42b8ff}\n#jholsom-boxcalc-v2 .jh-check{display:flex;align-items:center;gap:8px;height:43px;margin-top:26px}\n#jholsom-boxcalc-v2 .jh-check input{width:20px;height:20px;margin:0}\n#jholsom-boxcalc-v2 .jh-check label{margin:0}\n#jholsom-boxcalc-v2 .jh-hint{font-size:12px;color:#aebfcd;margin-top:8px}\n#jholsom-boxcalc-v2 button{border:0;background:#087fd4;color:#fff;font-weight:bold;border-radius:9px;padding:13px 22px;cursor:pointer;font-size:16px}\n#jholsom-boxcalc-v2 button:hover{background:#0a97ef}\n#jholsom-boxcalc-v2 .jh-results{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin-top:15px}\n#jholsom-boxcalc-v2 .jh-result{min-width:0;padding:16px;background:#102a25;border:1px solid #236d52;border-radius:10px}\n#jholsom-boxcalc-v2 .jh-result small{display:block;color:#b5d8c9;font-size:12px}\n#jholsom-boxcalc-v2 .jh-result strong{display:block;color:#62f0a0;font-size:24px;margin-top:6px;overflow-wrap:anywhere}\n#jholsom-boxcalc-v2 .jh-result.jh-warn{background:#2c2610;border-color:#8a7322}\n#jholsom-boxcalc-v2 .jh-result.jh-warn small{color:#e6d59a}\n#jholsom-boxcalc-v2 .jh-result.jh-warn strong{color:#ffd54a}\n#jholsom-boxcalc-v2 .jh-result.jh-bad{background:#2e1414;border-color:#8b2c2c}\n#jholsom-boxcalc-v2 .jh-result.jh-bad small{color:#f0b9b9}\n#jholsom-boxcalc-v2 .jh-result.jh-bad strong{color:#ff7b7b}\n#jholsom-boxcalc-v2 .jh-alerts div{margin-top:10px;padding:10px 14px;border-radius:8px;background:#2c2610;border:1px solid #8a7322;color:#ffe9a6;font-size:14px}\n#jholsom-boxcalc-v2 .jh-alerts div.jh-red{background:#2e1414;border-color:#8b2c2c;color:#ffc4c4}\n#jholsom-boxcalc-v2 .jh-build{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:16px}\n#jholsom-boxcalc-v2 table{width:100%;border-collapse:collapse;font-size:14px}\n#jholsom-boxcalc-v2 th,#jholsom-boxcalc-v2 td{text-align:left;padding:7px 8px;border-bottom:1px solid #304456}\n#jholsom-boxcalc-v2 th{color:#9fd3ff;font-size:12px;text-transform:uppercase}\n#jholsom-boxcalc-v2 td.n,#jholsom-boxcalc-v2 th.n{text-align:right;white-space:nowrap}\n#jholsom-boxcalc-v2 svg{width:100%;height:auto;max-height:260px;display:block}\n#jholsom-boxcalc-v2 .jh-pieces{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;align-items:start}\n#jholsom-boxcalc-v2 .jh-piece{background:#0c1520;border:1px solid #304456;border-radius:10px;padding:10px}\n#jholsom-boxcalc-v2 .jh-pname{font-weight:700;font-size:13px;color:#dbe9f3;margin-bottom:4px}\n#jholsom-boxcalc-v2 .jh-let{display:inline-block;min-width:20px;height:20px;line-height:20px;text-align:center;border-radius:50%;background:#087fd4;color:#fff;font-size:12px;margin-right:4px}\n#jholsom-boxcalc-v2 .jh-pname span{color:#62f0a0;margin-left:4px}\n#jholsom-boxcalc-v2 .jh-dsp{background:#05090d;border:1px solid #2a3a48;border-radius:12px;padding:12px}\n#jholsom-boxcalc-v2 .jh-dsp-screen{background:#0a1a14;border:1px solid #1d4a37;border-radius:8px;margin-bottom:12px;overflow:hidden}\n#jholsom-boxcalc-v2 .jh-dsp-screen svg{max-height:none}\n#jholsom-boxcalc-v2 .jh-dsp-row{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}\n#jholsom-boxcalc-v2 .jh-ch{background:#121c26;border:1px solid #304456;border-radius:10px;padding:10px;min-width:0}\n#jholsom-boxcalc-v2 .jh-ch-head{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px}\n#jholsom-boxcalc-v2 .jh-ch-head span{font:bold 20px Arial,sans-serif;color:#fff;letter-spacing:.02em}\n#jholsom-boxcalc-v2 .jh-ch-head small{flex:1 1 120px;color:#aebfcd;font-size:12px;min-width:0}\n#jholsom-boxcalc-v2 .jh-on{display:flex;align-items:center;margin:0;cursor:pointer}\n#jholsom-boxcalc-v2 .jh-on input{position:absolute;opacity:0;width:1px;height:1px}\n#jholsom-boxcalc-v2 .jh-on b{display:inline-block;padding:6px 14px;border-radius:6px;background:#2a3a48;color:#7d8e9c;font-size:13px;border:1px solid #3d5163}\n#jholsom-boxcalc-v2 .jh-on input:checked+b{background:#1d6b4a;color:#c9ffe2;border-color:#62f0a0;box-shadow:0 0 8px rgba(98,240,160,.35)}\n#jholsom-boxcalc-v2 .jh-on input:focus-visible+b{outline:2px solid #42b8ff}\n#jholsom-boxcalc-v2 .jh-ch-body{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}\n@media(max-width:480px){#jholsom-boxcalc-v2 .jh-dsp-row{grid-template-columns:minmax(0,1fr)}}\n#jholsom-boxcalc-v2 .jh-note{font-size:13px;color:#b9cbd8;margin-top:14px}\n#jholsom-boxcalc-v2 .jh-error{color:#ffb2aa;font-weight:bold;margin-top:12px}\n#jholsom-boxcalc-v2 .jh-layout{display:grid;grid-template-columns:minmax(0,1fr);gap:0 20px}\n@media(min-width:1150px){#jholsom-boxcalc-v2 .jh-layout{grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);align-items:start}#jholsom-boxcalc-v2 .jh-left .jh-grid,#jholsom-boxcalc-v2 .jh-right .jh-results{grid-template-columns:repeat(2,minmax(0,1fr))}#jholsom-boxcalc-v2 .jh-right .jh-build{grid-template-columns:minmax(0,1fr)}#jholsom-boxcalc-v2 .jh-right .jh-results{margin-top:14px}}\n@media(max-width:1050px){#jholsom-boxcalc-v2 .jh-grid,#jholsom-boxcalc-v2 .jh-results{grid-template-columns:repeat(3,minmax(0,1fr))}#jholsom-boxcalc-v2 .jh-build{grid-template-columns:minmax(0,1fr)}}\n@media(max-width:750px){#jholsom-boxcalc-v2 .jh-grid,#jholsom-boxcalc-v2 .jh-results{grid-template-columns:repeat(2,minmax(0,1fr))}}\n@media(max-width:480px){#jholsom-boxcalc-v2 .jh-pieces{grid-template-columns:minmax(0,1fr)}#jholsom-boxcalc-v2{padding:12px;border-radius:10px}#jholsom-boxcalc-v2 .jh-panel{padding:12px}#jholsom-boxcalc-v2 h2{font-size:22px}#jholsom-boxcalc-v2 .jh-grid,#jholsom-boxcalc-v2 .jh-results{grid-template-columns:minmax(0,1fr)}#jholsom-boxcalc-v2 .jh-check{margin-top:0}}\n";(document.head||document.documentElement).appendChild(s);})();

(function(){
function init(){
if(!document.body)return;
if(document.getElementById('jholsom-boxcalc-v2'))return;
var host=document.getElementById('calculadora-caixas-jholsom-v2');
if(!host){
  var main=document.querySelector('.page-content, .page-detail, main, #content') || document.body;
  host=document.createElement('div');
  host.id='calculadora-caixas-jholsom-v2';
  main.appendChild(host);
}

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

/* Dutos tipicos: [rotulo, diametro interno cm, parede mm]. Valores aproximados: confira com paquimetro. */
var PORTS=[
['Personalizado',0,0],
['Duto plástico 2" (≈5 cm interno)',5,2.5],
['Duto plástico 3" (≈7,5 cm interno)',7.5,3],
['Duto plástico 4" (≈10 cm interno)',10,3],
['Duto plástico 5" (≈12,5 cm interno)',12.5,3],
['Tubo PVC esgoto 75 mm',7.16,1.7],
['Tubo PVC esgoto 100 mm',9.64,1.8],
['Tubo PVC esgoto 150 mm',14.5,2.5]
];
var portOpts=[],k;
for(k=0;k<PORTS.length;k++)portOpts.push([String(k),PORTS[k][0]]);

host.innerHTML='<section id="jholsom-boxcalc-v2">'+
'<h2>CALCULADORA DE CAIXAS ACÚSTICAS | JHOLSOM</h2>'+
'<p>Caixa dutada (bass-reflex) com dutos retangulares: comprimento do duto, velocidade do ar, medidas da caixa e plano de corte.</p>'+
'<div class="jh-layout"><div class="jh-left">'+
'<div class="jh-panel"><h3>1. Alto-falantes</h3><div class="jh-grid">'+
field('size','Diâmetro nominal (polegadas)','','1','30','1')+
field('power','Potência de cada falante (W RMS)','','1','20000','1')+
field('qty','Quantidade de falantes',1,'1','24','1')+
field('spdisp','Deslocamento de CADA falante (litros)','','0','100','0.1')+
field('xmax','Xmax (mm)','','1','80','0.1')+
field('sd','Sd (cm²) — opcional',"",'10','5000','1')+
field('fs','Fs (Hz) — opcional','','1','200','0.1')+
field('qts','Qts — opcional','','0.01','5','0.001')+
field('vas','Vas (litros) — opcional','','0.01','1000','0.1')+
field('qes','Qes — opcional',"",'0.01','5','0.001')+
'</div><div class="jh-hint">Sd e Xmax estão no manual do falante. Sem Sd, a calculadora estima pela polegada. Fs, Qts e Vas servem para a sugestão automática de caixa, na parte 2.</div></div>'+
'<div class="jh-panel"><h3>2. Caixa e sintonia</h3>'+
'<div class="jh-grid">'+
select('sugmode','Não sabe o volume e a sintonia?',[['params','Sugerir pelos parâmetros (Fs, Qts, Vas)'],['size','Sugerir pelo tamanho do falante']],'params')+
select('style','Estilo do som',[['spl','Grave forte (pressão)'],['sq','Som de qualidade (SQ)']],'spl')+
'<div><label>&nbsp;</label><button id="jhv2-suggest" type="button" style="width:100%;height:43px;padding:0 12px;font-size:14px;background:#1d6b4a">SUGERIR VOLUME E SINTONIA</button></div>'+
'</div><div id="jhv2-sugmsg" class="jh-hint"></div>'+
'<div class="jh-grid" style="margin-top:14px">'+
field('net','Volume líquido desejado (litros)','','1','2000','0.1')+
field('fb','Sintonia desejada Fb (Hz)','','10','200','0.1')+
select('trav','Travamento interno',[['auto','Automático (pelo tamanho do falante)'],['h','1 travessa horizontal'],['x','Cruz (horizontal + vertical)'],['none','Sem travamento']],'auto')+
field('brace','Outros reforços extras (litros)',0,'0','200','0.1')+
field('other','Outros deslocamentos internos (litros)',0,'0','200','0.1')+
'</div><div class="jh-hint">Travamento automático: falante até 12" leva uma travessa horizontal; de 15" e 18" leva uma cruz (horizontal + vertical) no meio da caixa. O volume das travessas já é descontado.</div></div>'+
'<div class="jh-panel"><h3>3. Dutos retangulares</h3><div class="jh-grid">'+
field('ports','Quantidade de dutos',1,'1','20','1')+
field('pw','Largura interna do duto (cm)',6,'1','200','0.01')+
field('ph','Altura interna do duto (cm)',42,'1','200','0.01')+
field('wall','Espessura da parede do duto (mm)',15,'0','60','0.1')+
select('shelf','Construção',[['yes','Prateleira vertical (usa lateral, tampo e fundo)'],['no','Duto independente']],'yes')+
'<div id="jhv2-w-pos">'+select('pos','Posição do duto (2 falantes)',[['center','No meio, entre os falantes (câmara única, 1 duto)'],['ends','Nas pontas (câmara separada, 1 duto por falante)']],'center')+'</div>'+
'</div><div class="jh-hint" id="jhv2-porthint"></div></div>'+
'<div class="jh-panel"><h3>4. Madeira e formato</h3><div class="jh-grid">'+
field('wood','Espessura da madeira (mm)',15,'3','60','1')+
'<div class="jh-check"><input id="jhv2-double" type="checkbox"><label for="jhv2-double">Frente dupla</label></div>'+
select('shape','Formato da caixa',[['rect','Retangular'],['trap','Trapezoidal (traseira inclinada)'],['cube','Cúbica']],'rect')+
field('wext','Largura externa (cm)',"",'10','300','0.1')+
field('hext','Altura externa (cm)',"",'10','300','0.1')+
field('dtop','Profundidade externa no topo (cm)',"",'5','300','0.1')+
'</div><div class="jh-hint" id="jhv2-shapehint"></div></div>'+
'<div class="jh-panel"><h3>5. Crossover (igual processador de áudio)</h3>'+
'<div class="jh-dsp">'+
'<div class="jh-dsp-screen"><svg id="jhv2-fscreen" viewBox="0 0 600 120" xmlns="http://www.w3.org/2000/svg"></svg></div>'+
'<div class="jh-dsp-row">'+
'<div class="jh-ch"><div class="jh-ch-head"><span>HPF</span><small>passa-alta · corte de baixo (subsônico)</small><label class="jh-on"><input id="jhv2-hpon" type="checkbox"><b>ON</b></label></div>'+
'<div class="jh-ch-body">'+field('hpf','Frequência (Hz)',30,'5','500','1')+select('hps','Inclinação',[['6','6 dB/oit'],['12','12 dB/oit'],['18','18 dB/oit'],['24','24 dB/oit'],['36','36 dB/oit'],['48','48 dB/oit']],'24')+'</div></div>'+
'<div class="jh-ch"><div class="jh-ch-head"><span>LPF</span><small>passa-baixa · corte de cima</small><label class="jh-on"><input id="jhv2-lpon" type="checkbox"><b>ON</b></label></div>'+
'<div class="jh-ch-body">'+field('lpf','Frequência (Hz)',80,'20','500','1')+select('lps','Inclinação',[['6','6 dB/oit'],['12','12 dB/oit'],['18','18 dB/oit'],['24','24 dB/oit'],['36','36 dB/oit'],['48','48 dB/oit']],'24')+'</div></div>'+
'</div></div>'+
'<div class="jh-hint">O grave toca entre o HPF e o LPF. Comece com o HPF um pouco abaixo da sintonia da caixa e o LPF entre 70 e 100 Hz. Os gráficos da parte 7 mudam na hora; a linha cinza é o resultado sem filtro.</div></div>'+
'<button id="jhv2-calculate" type="button">CALCULAR CAIXA</button>'+
'<div id="jhv2-message" role="status"></div>'+
'</div><div class="jh-right">'+
'<div class="jh-results" id="jhv2-results"></div>'+
'<div class="jh-alerts" id="jhv2-alerts"></div>'+
'<div id="jhv2-buildwrap"></div>'+
'</div></div>'+
'<div class="jh-note">Comprimento do duto pelo método de Helmholtz (som a 340 m/s; raio circular equivalente; correção de 1,38 × raio para prateleira, e 1,46 para independente). Câmara separada: cada falante tem metade do volume e o seu duto. Duto em L: comprimento medido pelo meio do duto. Velocidade do ar estimada no pior caso: falante na excursão máxima (Xmax) perto da sintonia. Até 5% da velocidade do som (≈17 m/s) é tranquilo; acima de 8% (≈27 m/s) o duto tende a assoprar. Medidas consideram os dutos inteiramente dentro da caixa. Os valores são aproximados: confira antes de cortar. A velocidade é estimada no Xmax (pior caso, mais seguro).</div>'+
'<div class="jh-note">Desenvolvida pela Jholsom com auxílio do Claude (Anthropic). Fórmula de sintonia Helmholtz: cálculo principal revisado com auxílio do ChatGPT (OpenAI). Os modelos de resposta acústica e excursão são estimativas de projeto.</div>'+
'</section>';

function field(id,label,value,min,max,step){
return '<div id="jhv2-w-'+id+'"><label for="jhv2-'+id+'">'+label+'</label><input id="jhv2-'+id+'" type="number" inputmode="decimal" value="'+value+'" min="'+min+'" max="'+max+'" step="'+step+'"></div>';
}
function select(id,label,opts,selected){
var h='<div><label for="jhv2-'+id+'">'+label+'</label><select id="jhv2-'+id+'">',i;
for(i=0;i<opts.length;i++)h+='<option value="'+opts[i][0]+'"'+(opts[i][0]===selected?' selected':'')+'>'+opts[i][1]+'</option>';
return h+'</select></div>';
}
function $(id){return host.querySelector('[id="jhv2-'+id+'"]');}
function num(id){return Number($(id).value);}
function fmt(n,d){return n.toLocaleString('pt-BR',{minimumFractionDigits:d,maximumFractionDigits:d});}
function card(label,value,cls){return '<div class="jh-result'+(cls?' '+cls:'')+'"><small>'+label+'</small><strong>'+value+'</strong></div>';}
function fail(msg){
$('message').innerHTML='<div class="jh-error">'+msg+'</div>';
$('results').innerHTML='';$('alerts').innerHTML='';$('buildwrap').innerHTML='';
}
function check(id){
var el=$(id),x=Number(el.value);
if(el.value.trim()===''||!isFinite(x)||x<Number(el.min)||x>Number(el.max)){
fail((el.value.trim()===''?'Preencha o campo: ':'Confira o campo: ')+el.previousSibling.textContent+'.');
return null;
}
return x;
}

function frontNeed(){
var c=num('size')*2.54+5,pw=num('pw'),wt=num('wall')/10,q=num('qty'),sh=$('shelf').value==='yes',lay=sh?(q===2?$('pos').value:'side'):'indep';
if(lay==='center')return 2*c+pw+2*wt;
if(lay==='ends')return 2*c+2*(pw+wt)+wt;
return q*c+pw+wt;
}
var started=false;
function calc(){
started=true;
['brace','other'].forEach(function(id){if($(id).value.trim()==='')$(id).value=0;});
var req=['size','power','qty','spdisp','xmax','net','fb','brace','other','ports','pw','ph','wall','wood'],v={},i;
for(i=0;i<req.length;i++){v[req[i]]=check(req[i]);if(v[req[i]]===null)return;}
if(v.qty%1||v.ports%1){fail('A quantidade de falantes e dutos precisa ser inteira.');return;}
v.sd=0;
if($('sd').value.trim()!==''){v.sd=check('sd');if(v.sd===null)return;}
var mode=$('shape').value,dbl=$('double').checked;
var wB=$('wext').value.trim()==='',hB=$('hext').value.trim()==='';
if(mode==='rect'&&!(wB&&hB)){if(wB||hB){fail('Preencha a largura e a altura externas, ou deixe as duas em branco para a calculadora escolher.');return;}mode='fixed';}
if(mode==='trap'&&(wB||hB||$('dtop').value.trim()==='')){fail('Na trapezoidal, preencha a largura, a altura e a profundidade do topo.');return;}
if(mode==='fixed'||mode==='trap'){v.wext=check('wext');if(v.wext===null)return;v.hext=check('hext');if(v.hext===null)return;}
if(mode==='trap'){v.dtop=check('dtop');if(v.dtop===null)return;}

/* Duto */
var shelf=$('shelf').value==='yes';
var layout=shelf?(v.qty===2?$('pos').value:'side'):'indep';
if(shelf)v.ports=layout==='ends'?2:1;
var SOM=340,KSH=1.377,KIND=1.46; 
var radius=Math.sqrt(v.pw*v.ph/Math.PI)/100;
var areaTotal=v.pw*v.ph/10000*v.ports;
var w=2*Math.PI*v.fb;
var effLen=areaTotal*Math.pow(SOM/w,2)/(v.net/1000);
var len=effLen-(shelf?KSH:KIND)*radius;
if(len<=0){fail('Esta combinação exige comprimento de duto zero ou negativo. Experimente outro área, quantidade de dutos, volume ou sintonia.');return;}
var outerR=radius+v.wall/1000;
var wt=v.wall/10;
var frontDepth=v.wood/1000*(dbl?2:1);
if(len<=frontDepth){fail('O comprimento do duto deve superar a espessura da frente.');return;}
var Lin=len-frontDepth,nWalls=shelf?(layout==='side'?1:2):0,wallLen=Lin;
function pvol(){return shelf?(v.ports*v.pw*v.ph*Lin+nWalls*wt*v.ph*wallLen)/10:v.ports*(v.pw+2*wt)*(v.ph+2*wt)*Lin/10;}
var portVol=pvol();
v.shelf=shelf;v.layout=layout;v.len=len*100;v.t=v.wood/10;v.ft=frontDepth*100;
var spkVol=v.qty*v.spdisp;
var gross=v.net+spkVol+v.brace+v.other+portVol;

/* Velocidade do ar */
var sdEst=!(v.sd>0);
var sdcm=sdEst?Math.PI*Math.pow(0.41*v.size*2.54,2):v.sd;
var volVel=w*(sdcm/10000)*(v.xmax/1000)*v.qty;
var vel=volVel/areaTotal,pct=vel/343*100;
var velCls=pct<=5?'':(pct<=8?'jh-warn':'jh-bad');
var dMin=volVel/17*10000/v.ports;

/* Medidas (repete para descontar o volume do duto em L e da divisória central) */
var t=v.wood/10,fronts=dbl?2:1,Vi,We,He,De,Wi,Hi,Di,Dt=0,Dti=0,trap=mode==='trap',th=0,bk=t,it,bend=false,Rlen=0,R1len=0,ctVol=0,chW=0,cone0=v.size*2.54,brVol=0,regs=[],tm=$('trav').value,bw=v.size>=15?7:6,hLen=0,nH=0,nV=0;
if(tm==='auto')tm=v.size>=15?'x':'h';
for(it=0;it<6;it++){
gross=v.net+spkVol+v.brace+v.other+portVol+ctVol+brVol;Vi=gross*1000;
if(trap){
We=v.wext;He=v.hext;Wi=We-2*t;Hi=He-2*t;Dt=v.dtop;
if(Wi<=0||Hi<=0){fail('Largura ou altura externa pequena demais para essa espessura de madeira.');return;}
De=Dt;
for(i=0;i<30;i++){th=Math.atan((De-Dt)/He);bk=t/Math.cos(th);De=2*(Vi/(Wi*Hi)+fronts*t+bk)-Dt;}
if(De<Dt){fail('A profundidade do topo está grande demais para esse volume: a caixa ficaria mais funda em cima do que embaixo. Diminua a profundidade do topo ou a largura/altura.');return;}
Di=De-fronts*t-bk;Dti=Dt-fronts*t-bk;
if(Dti<=0){fail('A profundidade do topo ficou pequena demais para a espessura da madeira. Aumente a profundidade do topo.');return;}
}else if(mode==='fixed'){
We=v.wext;He=v.hext;Wi=We-2*t;Hi=He-2*t;
if(Wi<=0||Hi<=0){fail('Largura ou altura externa pequena demais para essa espessura de madeira.');return;}
Di=Vi/(Wi*Hi);
}else if(shelf&&mode!=='cube'){
Hi=v.ph;Wi=Math.max(Hi*1.15,frontNeed());Di=Vi/(Wi*Hi);We=Wi+2*t;He=Hi+2*t;
}else{
var r=mode==='cube'?[1,1,1]:[1.4,1,0.95];
var s=Math.pow(Vi/(r[0]*r[1]*r[2]),1/3);
Wi=r[0]*s;Hi=r[1]*s;Di=r[2]*s;We=Wi+2*t;He=Hi+2*t;
}
if(!trap)De=Di+(1+fronts)*t;
var DiU=trap?Dti:Di,ftc=fronts*t;
chW=layout==='ends'?(Wi-t)/2:Wi;
if(shelf&&layout!=='center'&&Lin*100>DiU-v.pw){
if(trap){fail('O duto não cabe reto nessa caixa trapezoidal e o duto em L só está disponível na caixa retangular. Use a retangular, uma caixa mais funda ou outra área de duto.');return;}
bend=true;Rlen=Di-v.pw-wt;R1len=len*100-ftc-Rlen-wt-v.pw;wallLen=(Rlen+R1len)/100;
}else{bend=false;wallLen=Lin;}
portVol=pvol();
ctVol=layout==='ends'?t*Hi*(trap?(Di+Dti)/2:Di)/1000:0;
var cM=Wi/2;
if(!shelf)regs=[[0,Wi]];else if(layout==='center')regs=[[0,cM-v.pw/2-t],[cM+v.pw/2+t,Wi]];else if(layout==='ends')regs=[[v.pw+t,cM-t/2],[cM+t/2,Wi-v.pw-t]];else regs=[[v.pw+t,Wi]];
brVol=0;nH=0;nV=0;hLen=0;
if(tm!=='none'){var sp=regs[0][1]-regs[0][0];
if(tm==='x'){hLen=(sp-t)/2;nH=2*regs.length;nV=regs.length;}else{hLen=sp;nH=regs.length;}
brVol=(nH*hLen+nV*Hi)*bw*t/1000;}
}
gross=v.net+spkVol+v.brace+v.other+portVol+ctVol+brVol;
v.trav={m:tm,bw:bw,regs:regs};
v.bend=bend;v.Rlen=Rlen;v.R1len=R1len;v.Di=Di;v.Wi=Wi;
var Lfit=Math.max(chW-2*v.pw,0),Lover=bend?R1len-Lfit:0;v.R1draw=bend?Math.min(R1len,Lfit):0;v.Lover=Lover;
if(bend&&Rlen<=0)
{fail('A caixa é rasa demais para o duto em L: a perna junto da lateral não tem espaço. Aumente a profundidade da caixa ou use outra área de duto.');return;}
if(shelf&&Math.abs(Hi-v.ph)>0.05){fail(mode==='cube'?'Com prateleira vertical a caixa não pode ser cúbica: na parte 4, escolha "Retangular".':'Na prateleira vertical, a altura interna da caixa tem que ser igual à altura do duto ('+fmt(v.ph,1)+' cm). Do jeito que está, a caixa ficou com '+fmt(He,1)+' cm de altura externa ('+fmt(Hi,1)+' cm por dentro). Na parte 4, coloque '+fmt(v.ph+2*t,1)+' cm na ALTURA externa (e não na largura), ou mude a altura do duto na parte 3 para '+fmt(Hi,1)+' cm.');return;}
if(shelf&&Math.abs(wt-t)>0.05){fail('Nesta versão, a prateleira deve ter a mesma espessura da caixa.');return;}

if(v.ph+(shelf?0:2*wt)>Hi+0.05||v.ports*(v.pw+(shelf?wt:2*wt))>=Wi){fail('O duto não cabe na frente da caixa.');return;}
if(!bend&&len*100-fronts*t> (trap?Dti:Di)){fail('O duto reto não cabe na profundidade disponível.'+(layout==='center'?' Com o duto no meio ele não vira em L: escolha "Nas pontas" na parte 3, que permite duto em L, ou use uma caixa mais funda.':''));return;}
/* Cards */
$('message').innerHTML='';
$('results').innerHTML=
card('Comprimento físico de CADA duto',fmt(len*100,1)+' cm')+
(shelf?card('Formato do duto',layout==='center'?'Reto, no meio':(layout==='ends'?'2 dutos nas pontas'+(bend?', em L':', retos'):(bend?'Em L, na lateral':'Reto, na lateral'))):'')+
(bend?card('Duto em L: pernas',fmt(ftc+Rlen+wt+v.pw/2,1)+' + '+fmt(R1len+v.pw/2,1)+' cm'):'')+
(ctVol>0?card('Volume da divisória central',fmt(ctVol,2)+' L'):'')+
(tm!=='none'?card('Travamento ('+(tm==='x'?'cruz':'1 travessa')+')',fmt(brVol,2)+' L descontados'):'')+
card('Velocidade do ar no duto',fmt(vel,1)+' m/s ('+fmt(pct,1)+'%)',velCls)+
card('Volume ocupado pelos dutos',fmt(portVol,2)+' L')+
card('Volume ocupado pelos falantes',fmt(spkVol,2)+' L')+
card('Volume interno bruto',fmt(gross,1)+' L')+
card(trap?'Medidas externas (L × A × P embaixo/topo)':'Medidas externas (L × A × P)',fmt(We,1)+' × '+fmt(He,1)+' × '+fmt(De,1)+(trap?'/'+fmt(Dt,1):'')+' cm')+
card('Área total dos dutos',fmt(areaTotal*10000,1)+' cm²')+
card('Potência RMS total',fmt(v.qty*v.power,0)+' W');

/* Alertas */
var al=[];
/* Confere valores estranhos (vírgula esquecida, ponto de milhar) */
(function(){
var bad=[],q;
function chk(id,lo,hi,nome,ex){var el=$(id);if(el.value.trim()==='')return;var x=Number(el.value);if(!(x>=lo&&x<=hi))bad.push(nome+' = '+fmt(x,x<10?3:1)+' (o normal fica entre '+fmt(lo,lo<1?2:0)+' e '+fmt(hi,hi<10?1:0)+'; exemplo: '+ex+')');}
if(v.power<20)bad.push('Potência = '+fmt(v.power,1)+' W. Se você digitou "1.100" com ponto, o campo entende 1,1 W: digite 1100, sem ponto');
chk('fs',12,150,'Fs','41');chk('qts',0.15,1.5,'Qts','0,44');chk('qes',0.15,2.5,'Qes','0,452');chk('vas',2,700,'Vas','76,3');chk('xmax',2,45,'Xmax','10,6');
if(v.spdisp>25||(v.spdisp>0&&v.spdisp<0.2))bad.push('Deslocamento = '+fmt(v.spdisp,2)+' L (o normal fica entre 0,5 e 10 L; exemplo: 5,6)');
if(v.sd>0){q=v.sd/(Math.PI*Math.pow(0.41*v.size*2.54,2));if(q<0.5||q>2)bad.push('Sd = '+fmt(v.sd,0)+' cm², fora do esperado para '+v.size+'" (uns '+fmt(Math.PI*Math.pow(0.41*v.size*2.54,2),0)+' cm²). Confira se está em cm² e não em m²');}
var qt=num('qts'),qe=num('qes');if(qt>0&&qe>0&&qe<=qt)bad.push('Qes ('+fmt(qe,3)+') deveria ser maior que o Qts ('+fmt(qt,3)+')');
if(bad.length)al.push(['jh-red','Confira estes valores, parecem digitados errado (vírgula esquecida ou ponto no lugar da vírgula): '+bad.join('; ')+'. Os resultados e gráficos ficam errados enquanto isso não for corrigido.']);
})();
if(pct>8)al.push(['jh-red','O duto vai assoprar: ar a '+fmt(vel,1)+' m/s. Use pelo menos '+v.ports+' duto(s) de '+fmt(dMin,1)+' cm² de área interna cada, ou aumente a quantidade de dutos.']);
else if(pct>5)al.push(['','Velocidade do ar no limite ('+fmt(vel,1)+' m/s). Para ficar tranquilo, o ideal seria duto(s) de pelo menos '+fmt(dMin,1)+' cm² de área interna, ou mais um duto.']);
if(sdEst)al.push(['','Sd não informado: usado '+fmt(sdcm,0)+' cm², estimado pela polegada. Com o Sd do manual a velocidade do ar fica mais precisa.']);
if(bend&&Lover>0.05){var Lreal=len-Lover/100,fbR=v.fb*Math.sqrt((len+KSH*radius)/(Lreal+KSH*radius));
al.push(['jh-red','Duto em L: a perna junto da traseira precisa ter '+fmt(R1len,1)+' cm para dar '+fmt(v.fb,0)+' Hz, mas deixando a passagem de '+fmt(v.pw,1)+' cm no fim da curva só cabem '+fmt(Lfit,1)+' cm'+(layout==='ends'?' em cada câmara':'')+' (faltam '+fmt(Lover,1)+' cm). As medidas de corte mostram a perna inteira de '+fmt(R1len,1)+' cm. Para caber, aumente a largura da caixa em uns '+fmt(Lover*(layout==='ends'?2:1),1)+' cm, ou use um duto mais estreito. Se cortar a perna com '+fmt(Lfit,1)+' cm, a caixa vai tocar em uns '+fmt(fbR,1)+' Hz.']);}
if(bend)al.push(['','O duto não cabe reto e foi feito em L: a primeira perna corre junto da lateral e para a '+fmt(v.pw+wt,1)+' cm da traseira; depois vira e corre '+fmt(R1len,1)+' cm junto da traseira'+(layout==='ends'?', em cada câmara':'')+'. O volume do L já foi descontado. Confira se o ímã do falante não encosta na parede do L.']);
if(shelf?(!bend&&Lin*100+v.pw>(trap?Dti:Di)):(len*100+Math.min(v.pw,v.ph)>Di))al.push(['jh-red','O duto ('+fmt(len*100,1)+' cm) não cabe reto na profundidade interna'+(trap?' de baixo':'')+' ('+fmt(Di,1)+' cm), deixando folga até a traseira. '+(layout==='center'?'Com o duto no meio ele não vira em L: escolha "Nas pontas" na parte 3, ou use uma caixa mais funda ou outra área de duto.':'Use curva/joelho, outra área de duto ou uma caixa mais funda.')]);
if(tm!=='none')al.push(['','Travamento: '+(tm==='x'?'cruz no meio da profundidade, uma barra vertical de '+fmt(Hi,1)+' cm e a horizontal em duas metades de '+fmt(hLen,1)+' cm':'uma travessa horizontal de '+fmt(hLen,1)+' cm no meio da profundidade')+(regs.length>1?(layout==='ends'?', em cada câmara':', de cada lado do duto'):'')+', com barras de '+bw+' cm × '+fmt(t*10,0)+' mm. Confira se o ímã do falante não encosta nela.']);
var cone=v.size*2.54;
var needW=shelf?frontNeed():v.qty*cone+v.ports*(v.pw+2*wt)+(v.qty+v.ports+1)*2;
if(cone>Hi)al.push(['jh-red','O falante de '+v.size+'" não cabe na altura interna da frente ('+fmt(Hi,1)+' cm). Aumente a altura.']);
else if(needW>Wi)al.push(['','Falantes e dutos lado a lado precisam de uns '+fmt(needW,0)+' cm de largura, e a frente tem '+fmt(Wi,1)+' cm por dentro. Confira a posição ou aumente a largura.']);
var ah='';for(i=0;i<al.length;i++)ah+='<div class="'+al[i][0]+'">'+al[i][1]+'</div>';
$('alerts').innerHTML=ah;

/* Plano de corte */
var P=[],ft=fronts*t,dh=trap?(De-Dt)*t/He:0;
if(trap){
P.push({n:'Frente'+(dbl?' (dupla)':''),q:fronts,w:We,h:He,front:1,k:'F',dw:'largura',dh:'altura'});
P.push({n:'Traseira inclinada',q:1,w:We,h:He/Math.cos(th),k:'K',dw:'largura',dh:'comprimento'});
P.push({n:'Tampo (cima)',q:1,w:We,h:Dt-ft-bk,k:'T',dw:'largura',dh:'profundidade'});
P.push({n:'Fundo (baixo)',q:1,w:We,h:De-ft-bk,k:'B',dw:'largura',dh:'profundidade'});
P.push({n:'Laterais',q:2,w:Dt+dh-ft-bk,w2:De-dh-ft-bk,h:He-2*t,trap:1,k:'S',dw:'prof. em cima',dw2:'prof. embaixo',dh:'altura'});
}else{
P.push({n:'Frente',q:1,w:We,h:He,front:1,k:'F',dw:'largura',dh:'altura'});
P.push({n:'Traseira',q:1,w:We,h:He,k:'K',dw:'largura',dh:'altura'});
if(dbl)P.push({n:'Frente dupla (reforço)',q:1,w:We,h:He,front:1,k:'F2',dw:'largura',dh:'altura'});
P.push({n:'Tampo e fundo',q:2,w:We,h:De-ft-t,k:'T',dw:'largura',dh:'profundidade'});
P.push({n:'Laterais',q:2,w:De-ft-t,h:He-2*t,k:'S',dw:'profundidade',dh:'altura'});
}
if(shelf){var qW=layout==='side'?1:2;
if(bend){P.push({n:'Divisória do duto (perna junto da lateral)',q:qW,w:Rlen,h:v.ph,k:'D',dw:'profundidade',dh:'altura'});P.push({n:'Divisória do duto (perna junto da traseira)',q:qW,w:R1len,h:v.ph,k:'D1',dw:'comprimento',dh:'altura'});}
else P.push({n:qW>1?'Divisórias do duto':'Divisória do duto',q:qW,w:Math.max(0,len*100-ft),h:v.ph,k:'D',dw:'profundidade',dh:'altura'});
if(layout==='ends'){if(trap)P.push({n:'Divisória central (separa as câmaras)',q:1,w:Dt+dh-ft-bk,w2:De-dh-ft-bk,h:He-2*t,trap:1,k:'CT',dw:'prof. em cima',dw2:'prof. embaixo',dh:'altura'});else P.push({n:'Divisória central (separa as câmaras)',q:1,w:Di,h:Hi,k:'CT',dw:'profundidade',dh:'altura'});}
}else{P.push({n:'Paredes laterais do duto',q:2*v.ports,w:Math.max(0,len*100-ft),h:v.ph+2*wt,k:'D',dw:'profundidade',dh:'altura'});P.push({n:'Tampo e fundo do duto',q:2*v.ports,w:Math.max(0,len*100-ft),h:v.pw,k:'D2',dw:'profundidade',dh:'largura'});}
if(tm!=='none'){P.push({n:'Travessa horizontal ('+bw+' cm de largura)',q:nH,w:hLen,h:bw,k:'TH',dw:'comprimento',dh:'largura'});if(nV)P.push({n:'Travessa vertical ('+bw+' cm de largura)',q:nV,w:Hi,h:bw,k:'TV',dw:'comprimento',dh:'largura'});}
var tb='',area=0,dr='';
for(i=0;i<P.length;i++){
var pc=P[i],med=pc.trap?fmt(pc.h,1)+' alt. × '+fmt(pc.w,1)+'/'+fmt(pc.w2,1)+' cm':fmt(pc.w,1)+' × '+fmt(pc.h,1)+' cm';
area+=pc.q*(pc.trap?(pc.w+pc.w2)/2:pc.w)*pc.h/10000;
var L=String.fromCharCode(65+i);pc.L=L;
tb+='<tr><td><b class="jh-let">'+L+'</b> '+pc.n+'</td><td class="n">'+pc.q+'×</td><td class="n">'+med+'</td></tr>';
dr+='<div class="jh-piece"><div class="jh-pname"><b class="jh-let">'+L+'</b> '+pc.n+' <span>'+pc.q+'×</span></div>'+pieceSvg(pc,v,cone,outerR*200)+'</div>';
}
var depthRows=trap?
'<tr><td>Profundidade embaixo</td><td class="n">'+fmt(De,1)+' cm</td><td class="n">'+fmt(Di,1)+' cm</td></tr>'+
'<tr><td>Profundidade no topo</td><td class="n">'+fmt(Dt,1)+' cm</td><td class="n">'+fmt(Dti,1)+' cm</td></tr>'+
'<tr><td>Inclinação da traseira</td><td class="n">'+fmt(th*180/Math.PI,1)+'°</td><td></td></tr>':
'<tr><td>Profundidade</td><td class="n">'+fmt(De,1)+' cm</td><td class="n">'+fmt(Di,1)+' cm</td></tr>';
$('buildwrap').innerHTML='<div class="jh-panel"><h3>6. Medidas e plano de corte</h3>'+
'<table><tr><th>Medida</th><th class="n">Externa</th><th class="n">Interna</th></tr>'+
'<tr><td>Largura</td><td class="n">'+fmt(We,1)+' cm</td><td class="n">'+fmt(Wi,1)+' cm</td></tr>'+
'<tr><td>Altura</td><td class="n">'+fmt(He,1)+' cm</td><td class="n">'+fmt(Hi,1)+' cm</td></tr>'+depthRows+
'</table><br><table><tr><th>Peça (MDF '+v.wood+' mm)</th><th class="n">Qtde</th><th class="n">Medida</th></tr>'+tb+
'<tr><td><b>Total de chapa</b></td><td></td><td class="n"><b>'+fmt(area,2)+' m²</b></td></tr></table>'+
'<div class="jh-hint">Ordem de montagem: a frente vai inteira, na largura e altura da caixa'+(trap?'; a traseira inclinada também tem a largura toda':' e a traseira é igual a ela')+'. Tampo e fundo têm a mesma largura e encaixam entre a frente e a traseira. As laterais fecham por dentro, entre o tampo e o fundo. Peças da mesma linha saem idênticas: dá para cortar juntas.'+(trap?' Na trapezoidal, as bordas de cima e de baixo da traseira levam chanfro de '+fmt(th*180/Math.PI,1)+'° e as medidas são aproximadas: confira no gabarito antes de cortar.':'')+' Acrescente a perda de serra e confira o furo do falante no manual.</div>'+
'<h3 style="margin-top:18px">Montagem (vista explodida)</h3>'+explodedSvg(We,He,De,Dt,t,fronts,trap,P,v,cone,outerR*200)+
'<div class="jh-hint">As letras são as mesmas da lista de peças.</div>'+
'<h3 style="margin-top:18px">Peças desenhadas (cm)</h3><div class="jh-pieces">'+dr+'<div class="jh-piece"><div class="jh-pname">Caixa montada <span>medidas por fora</span></div>'+assembledSvg(We,He,De,Dt,trap,v,cone,outerR*200)+'</div></div>'+
'</div>'+graphs(v,len);
}

function graphs(v,len){
var head='<div class="jh-panel"><h3>7. Curva de resposta e excursão do cone</h3>';
var fs=num('fs'),qts=num('qts'),vas=num('vas'),qes=num('qes'),n=v.qty;
if(!(fs>0&&qts>0&&vas>0))return head+'<div class="jh-hint">Preencha Fs, Qts e Vas na parte 1 para ver os gráficos.</div></div>';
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
/* Ganho do carro: ~12 dB/oitava abaixo de 60 Hz, até +24 dB (média de carros de passeio) */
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
var note='<div class="jh-hint">Resposta relativa: 0 dB é o nível normal do falante; acima disso é ganho, abaixo é perda. "No carro" soma um ganho de cabine típico (cerca de 12 dB por oitava abaixo de 60 Hz); cada carro é diferente. Cada falante com '+fmt(v.power,0)+' W RMS contínuos, o pior caso: com música a excursão real é menor'+(qesEst?'. Qes não informado: estimado em '+fmt(qes,2)+' pelo Qts':'')+'.</div>';
var filt=hpon||lpon,al2='';
var fw=(hpon&&lpon&&lpf<hpf*1.6)?'<div class="jh-alerts"><div>O HPF ('+fmt(hpf,0)+' Hz) e o LPF ('+fmt(lpf,0)+' Hz) estão muito próximos: sobra uma faixa estreita de grave. O normal é o HPF abaixo da sintonia ('+fmt(v.fb,0)+' Hz) e o LPF entre uns 80 e 120 Hz.</div></div>':'';
var below=fMaxX<v.fb;
var fix=below?(hpon?'Suba a frequência do HPF ou use uma inclinação maior.':'Ligue o HPF na parte 5, começando em uns '+fmt(v.fb*0.85,0)+' Hz.'):'Use menos potência ou uma caixa um pouco menor.';
if(maxX>xl)al2='<div class="jh-alerts"><div class="jh-red">O cone chega a '+fmt(maxX,1)+' mm perto de '+fmt(fMaxX,0)+' Hz, acima do limite mecânico estimado (cerca de '+fmt(xl,0)+' mm, o dobro do Xmax). Risco de danificar o falante. '+fix+'</div></div>';
else if(maxX>v.xmax)al2='<div class="jh-alerts"><div>O cone chega a '+fmt(maxX,1)+' mm perto de '+fmt(fMaxX,0)+' Hz: passa do Xmax ('+fmt(v.xmax,1)+' mm), mas fica abaixo do limite mecânico estimado (cerca de '+fmt(xl,0)+' mm). Pode aumentar a distorção e o risco de dano; confira o limite mecânico real do fabricante. '+(below?fix:'')+'</div></div>';
else if(hpon)al2='<div class="jh-alerts"><div style="background:#102a25;border-color:#236d52;color:#b5f5d0">Com o HPF em '+fmt(hpf,0)+' Hz, o cone fica abaixo do Xmax em todas as frequências (máximo de '+fmt(maxX,1)+' mm).</div></div>';
return head+'<div class="jh-results" style="margin-top:0;margin-bottom:12px">'+
card('Pico da resposta',(pk>=0?'+':'')+fmt(pk,1)+' dB em '+fmt(fpk,0)+' Hz')+
card('Pico no carro (SPL a 1 m)',fmt(pkc,0)+' dB em '+fmt(fpkc,0)+' Hz')+
card('Corte de −3 dB (F3)',fmt(f3,1)+' Hz')+
card('Excursão máxima'+(filt?' (com filtros)':''),fmt(maxX,1)+' mm',xc(maxX))+
'</div>'+
chart(F,REL,{t:'Resposta de frequência (relativa, dB)',col:'#42b8ff',fb:v.fb,Y0:filt?REL0:null,mode:'rel'})+
chart(F,RC,{t:'SPL no carro (dB a 1 m)',col:'#c58cff',fb:v.fb,mode:'spl'})+
chart(F,X,{t:'Excursão do cone (mm)',col:'#62f0a0',fb:v.fb,Y0:filt?X0s:null,mode:'exc',xmax:v.xmax})+al2+fw+note+'</div>';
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
if(o.xmax*2<=ymax){var l2=py(o.xmax*2);g+='<line x1="'+ml+'" y1="'+l2+'" x2="'+(ml+pw)+'" y2="'+l2+'" stroke="#ff7b7b" stroke-dasharray="6 4" stroke-width="1.5"/><text x="'+(ml+pw-4)+'" y="'+(l2-5)+'" fill="#ff7b7b" '+tx+' text-anchor="end">Limite mecânico estimado '+fmt(o.xmax*2,0)+' mm</text>';}
}
var d='';
if(o.Y0){for(i=0;i<F.length;i++)d+=(i?'L':'M')+px(F[i]).toFixed(1)+' '+py(o.Y0[i]).toFixed(1);g+='<path d="'+d+'" fill="none" stroke="#7d8e9c" stroke-width="1.5" stroke-dasharray="5 4"/>';d='';}
for(i=0;i<F.length;i++)d+=(i?'L':'M')+px(F[i]).toFixed(1)+' '+py(Y[i]).toFixed(1);
g+='<path d="'+d+'" fill="none" stroke="'+o.col+'" stroke-width="2.5"/>';
return g+'</svg>';
}

function explodedSvg(We,He,De,Dt,t,fronts,trap,P,v,cone,pd){
var ft=fronts*t,e=Math.max(We,He,De)*0.18,i,j,Lk={};
for(i=0;i<P.length;i++)if(!Lk[P[i].k])Lk[P[i].k]=P[i].L;
var LF=Lk.F,LK=Lk.K,LT=Lk.T,LB=trap?Lk.B:Lk.T,LS=Lk.S;
var th=Math.atan((De-Dt)/He),bk=trap?t/Math.cos(th):t;
function zo(y){return trap?Dt+(De-Dt)*(He-y)/He:De;}
function zi(y){return zo(y)-bk;}
function box(x0,x1,y0,y1,z0,z1){return {base:[[x0,y0,z0],[x1,y0,z0],[x1,y1,z0],[x0,y1,z0]],T:[0,0,z1-z0]};}
function side(x0){return {base:[[x0,t,ft],[x0,He-t,ft],[x0,He-t,zi(He-t)],[x0,t,zi(t)]],T:[t,0,0]};}
var pcs=[];
pcs.push({g:{base:[[0,He-t,ft],[We,He-t,ft],[We,He-t,zi(He-t)],[0,He-t,zi(He)]],T:[0,t,0]},o:[0,e,0],L:LT});
pcs.push({g:{base:[[0,0,ft],[We,0,ft],[We,0,zi(0)],[0,0,zi(t)]],T:[0,t,0]},o:[0,-e,0],L:LB});
pcs.push({g:side(0),o:[-e,0,0],L:LS});
pcs.push({g:side(We-t),o:[e,0,0],L:LS});
pcs.push({g:box(0,We,0,He,0,ft),o:[0,0,-e*1.3],L:LF,front:1});
if(v.shelf){
var Wi=We-2*t,pw=v.pw,cM=Wi/2,zb=ft+v.Di,lr=v.bend?v.Rlen:v.len-ft,xs=[];
if(v.layout==='center')xs=[[cM-pw/2-t,-1],[cM+pw/2,1]];else if(v.layout==='ends')xs=[[pw,-1],[Wi-pw-t,1]];else xs=[[pw,-1]];
for(j=0;j<xs.length;j++){var xw=t+xs[j][0],sg=xs[j][1];
pcs.push({g:box(xw,xw+t,t,He-t,ft,ft+lr),o:[sg*e*0.35,0,0],L:Lk.D});
if(v.bend){var xa=sg<0?t+pw:t+Wi-pw-v.R1draw;pcs.push({g:box(xa,xa+v.R1draw,t,He-t,zb-pw-t,zb-pw),o:[sg*e*0.35,0,e*0.25],L:Lk.D1});}
}
if(v.layout==='ends'&&!trap)pcs.push({g:box(t+cM-t/2,t+cM+t/2,t,He-t,ft,zb),o:[0,e*0.5,0],L:Lk.CT});
}
if(trap){
var dy=He,dz=Dt-De,ln=Math.sqrt(dy*dy+dz*dz);
pcs.push({g:{base:[[0,0,De],[We,0,De],[We,He,Dt],[0,He,Dt]],T:[0,dz/ln*t,-dy/ln*t]},o:[0,0,e*1.1],L:LK});
}else{
pcs.push({g:box(0,We,0,He,De-t,De),o:[0,0,e*1.1],L:LK});
}
if(v.trav&&v.trav.m!=='none'){var tv=v.trav,zc=trap?(ft+zi(He/2))/2:ft+v.Di/2,bz0=zc-tv.bw/2,bz1=zc+tv.bw/2,yc=He/2,r2;
for(r2=0;r2<tv.regs.length;r2++){var a=t+tv.regs[r2][0],b=t+tv.regs[r2][1],m=(a+b)/2;
if(tv.m==='x'){pcs.push({g:box(m-t/2,m+t/2,t,He-t,bz0,bz1),o:[0,0,0],L:Lk.TV});pcs.push({g:box(a,m-t/2,yc-t/2,yc+t/2,bz0,bz1),o:[0,0,0],L:Lk.TH});pcs.push({g:box(m+t/2,b,yc-t/2,yc+t/2,bz0,bz1),o:[0,0,0],L:Lk.TH});}
else pcs.push({g:box(a,b,yc-t/2,yc+t/2,bz0,bz1),o:[0,0,0],L:Lk.TH});}}
var ca=Math.cos(0.65),sa=Math.sin(0.65),kk=0.55;
function pr(p){return [p[0]+kk*p[2]*ca,-p[1]-kk*p[2]*sa];}
var V=[0.42,0.4,-1];
var faces=[],labels=[],minx=1e9,miny=1e9,maxx=-1e9,maxy=-1e9;
function add(a,b){return [a[0]+b[0],a[1]+b[1],a[2]+b[2]];}
function sub(a,b){return [a[0]-b[0],a[1]-b[1],a[2]-b[2]];}
function cross(a,b){return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];}
function dot(a,b){return a[0]*b[0]+a[1]*b[1]+a[2]*b[2];}
for(i=0;i<pcs.length;i++){
var pc=pcs[i],B=[],Tp=[],n=pc.g.base.length,c=[0,0,0];
for(j=0;j<n;j++){B.push(add(pc.g.base[j],pc.o));Tp.push(add(B[j],pc.g.T));}
for(j=0;j<n;j++){c=add(c,B[j]);c=add(c,Tp[j]);}
c=[c[0]/(2*n),c[1]/(2*n),c[2]/(2*n)];
var F=[B,Tp.slice()];
for(j=0;j<n;j++){var q=(j+1)%n;F.push([B[j],B[q],Tp[q],Tp[j]]);}
pc.vis=[];
for(j=0;j<F.length;j++){
var f=F[j],nn=cross(sub(f[1],f[0]),sub(f[2],f[0])),fc=[0,0,0],m;
for(m=0;m<f.length;m++)fc=add(fc,f[m]);fc=[fc[0]/f.length,fc[1]/f.length,fc[2]/f.length];
if(dot(nn,sub(fc,c))<0)nn=[-nn[0],-nn[1],-nn[2]];
var lenn=Math.sqrt(dot(nn,nn))||1;nn=[nn[0]/lenn,nn[1]/lenn,nn[2]/lenn];
if(dot(nn,V)<=0.001)continue;
var sh=nn[1]>0.5?'#5d7a92':(nn[2]<-0.5?'#46627a':'#33495c');
var pts=[];for(m=0;m<f.length;m++){var q2=pr(f[m]);pts.push(q2);if(q2[0]<minx)minx=q2[0];if(q2[0]>maxx)maxx=q2[0];if(q2[1]<miny)miny=q2[1];if(q2[1]>maxy)maxy=q2[1];}
var ar=0;for(m=0;m<pts.length;m++){var r1=pts[m],r2=pts[(m+1)%pts.length];ar+=r1[0]*r2[1]-r2[0]*r1[1];}
pc.vis.push({pts:pts,sh:sh,area:Math.abs(ar)/2,front:nn[2]<-0.5,fc:fc});
}
pc.key=c[2]-0.42*c[0]-0.4*c[1];
var lp=pc.front?pr([We*0.93,He*0.87,pc.g.base[0][2]+pc.o[2]]):pr(add(c,[pc.o[0]*0.75,pc.o[1]*0.75,pc.o[2]*0.75]));pc.lp=lp;
if(lp[0]-e*0.2<minx)minx=lp[0]-e*0.2;if(lp[0]+e*0.2>maxx)maxx=lp[0]+e*0.2;if(lp[1]-e*0.2<miny)miny=lp[1]-e*0.2;if(lp[1]+e*0.2>maxy)maxy=lp[1]+e*0.2;
}
pcs.sort(function(a,b){return b.key-a.key;});
var pad=Math.max(maxx-minx,maxy-miny)*0.04,W=maxx-minx+pad*2,H=maxy-miny+pad*2,sw=Math.max(W,H)/400,fs=Math.max(W,H)/26;
var g='<svg viewBox="'+(minx-pad)+' '+(miny-pad)+' '+W+' '+H+'" style="max-height:420px;margin:6px 0" xmlns="http://www.w3.org/2000/svg">';
var lab='';
for(i=0;i<pcs.length;i++){
var big=null;
for(j=0;j<pcs[i].vis.length;j++){
var fv=pcs[i].vis[j],d='';
for(var m2=0;m2<fv.pts.length;m2++)d+=(m2?' ':'')+fv.pts[m2][0].toFixed(2)+','+fv.pts[m2][1].toFixed(2);
g+='<polygon points="'+d+'" fill="'+fv.sh+'" stroke="#9fd3ff" stroke-width="'+sw+'" stroke-linejoin="round"/>';
if(!big||fv.area>big.area)big=fv;
}
if(pcs[i].front){var fz=pcs[i].g.base[0][2]+pcs[i].o[2],c0=pr([t,He/2,fz]);g+=frontMarks(v,We-2*t,c0[0],c0[1],sw,false);}
{var cx=pcs[i].lp[0],cy=pcs[i].lp[1];
lab+='<circle cx="'+cx+'" cy="'+cy+'" r="'+fs*0.75+'" fill="#087fd4" stroke="#fff" stroke-width="'+sw+'"/><text x="'+cx+'" y="'+(cy+fs*0.35)+'" fill="#fff" font-size="'+fs+'" font-weight="bold" text-anchor="middle" font-family="Arial,sans-serif">'+pcs[i].L+'</text>';}
}
return g+lab+'</svg>';
}

function assembledSvg(We,He,De,Dt,trap,v,cone,pd){
var ca=Math.cos(0.65),sa=Math.sin(0.65),kk=0.55,zt=trap?Dt:De,i;
function pr(p){return [p[0]+kk*p[2]*ca,-p[1]-kk*p[2]*sa];}
function poly(pts,fill){var d='';for(var j=0;j<pts.length;j++){var q=pr(pts[j]);d+=(j?' ':'')+q[0].toFixed(2)+','+q[1].toFixed(2);}return '<polygon points="'+d+'" fill="'+fill+'" stroke="#9fd3ff" stroke-width="'+sw+'" stroke-linejoin="round"/>';}
var all=[[0,0,0],[We,0,0],[We,He,0],[0,He,0],[0,He,zt],[We,He,zt],[We,0,De]],minx=1e9,miny=1e9,maxx=-1e9,maxy=-1e9;
for(i=0;i<all.length;i++){var q=pr(all[i]);minx=Math.min(minx,q[0]);maxx=Math.max(maxx,q[0]);miny=Math.min(miny,q[1]);maxy=Math.max(maxy,q[1]);}
var m=Math.max(maxx-minx,maxy-miny),pad=m*0.17,sw=m/300,fs=m/15;
var g='<svg viewBox="'+(minx-pad)+' '+(miny-pad)+' '+(maxx-minx+pad*2)+' '+(maxy-miny+pad*2)+'" xmlns="http://www.w3.org/2000/svg">';
g+=poly([[We,0,0],[We,He,0],[We,He,zt],[We,0,De]],'#33495c');
g+=poly([[0,He,0],[We,He,0],[We,He,zt],[0,He,zt]],'#5d7a92');
g+=poly([[0,0,0],[We,0,0],[We,He,0],[0,He,0]],'#46627a');
var c0=pr([v.t,He/2,0]);g+=frontMarks(v,We-2*v.t,c0[0],c0[1],sw,true);
var tx='fill="#dbe9f3" font-size="'+fs+'" font-family="Arial,sans-serif" text-anchor="middle"';
function lab(a,b,off,txt,rot){var p1=pr(a),p2=pr(b),mx=(p1[0]+p2[0])/2+off[0],my=(p1[1]+p2[1])/2+off[1];var r=rot?Math.atan2(p2[1]-p1[1],p2[0]-p1[0])*180/Math.PI:0;if(r>90)r-=180;if(r<-90)r+=180;return '<text x="'+mx+'" y="'+my+'" '+tx+(r?' transform="rotate('+r.toFixed(1)+' '+mx+' '+my+')"':'')+'>'+txt+'</text>';}
function nm(t){return '<tspan font-size="'+(fs*0.62)+'" fill="#9fd3ff"> '+t+'</tspan>';}
g+=lab([0,0,0],[We,0,0],[0,fs*1.3],fmt(We,1)+nm('largura'),0);
g+='<text x="'+(pr([0,He/2,0])[0]-fs*0.6)+'" y="'+pr([0,He/2,0])[1]+'" '+tx+' transform="rotate(-90 '+(pr([0,He/2,0])[0]-fs*0.6)+' '+pr([0,He/2,0])[1]+')">'+fmt(He,1)+nm('altura')+'</text>';
if(trap){g+=lab([0,He,0],[0,He,zt],[-fs*0.6,-fs*0.3],fmt(Dt,1)+nm('em cima'),1);g+=lab([We,0,0],[We,0,De],[fs*0.9,fs*0.6],fmt(De,1)+nm('embaixo'),1);}
else g+=lab([We,0,0],[We,0,De],[fs*0.9,fs*0.6],fmt(De,1)+nm('profundidade'),1);
return g+'</svg>';
}

function frontLay(v,Wi){
var d=v.size*2.54*0.92,pw=v.pw,t=v.t,S=[],M=[],i,c=Wi/2;
function spread(a,b,n){for(var j=0;j<n;j++)S.push(a+(b-a)*(j+0.5)/n);}
if(!v.shelf){var n=v.qty+v.ports,tot=v.qty*d+v.ports*pw,gap=Math.max((Wi-tot)/(n+1),0.5),x=gap;for(i=0;i<v.qty;i++){S.push(x+d/2);x+=d+gap;}for(i=0;i<v.ports;i++){M.push([x,pw]);x+=pw+gap;}}
else if(v.layout==='center'){M.push([c-pw/2,pw]);spread(0,c-pw/2-t,1);spread(c+pw/2+t,Wi,1);}
else if(v.layout==='ends'){M.push([0,pw]);M.push([Wi-pw,pw]);spread(pw+t,c-t/2,1);spread(c+t/2,Wi-pw-t,1);}
else{M.push([0,pw]);spread(pw+t,Wi,v.qty);}
return {S:S,M:M};
}
function frontMarks(v,Wi,X0,CY,sw,fancy){
var L=frontLay(v,Wi),d=v.size*2.54*0.92,g='',i;
for(i=0;i<L.M.length;i++)g+='<rect x="'+(X0+L.M[i][0])+'" y="'+(CY-v.ph/2)+'" width="'+L.M[i][1]+'" height="'+v.ph+'" fill="#000" stroke="#62f0a0" stroke-width="'+sw+'"/>';
for(i=0;i<L.S.length;i++){var cx=X0+L.S[i];g+='<circle cx="'+cx+'" cy="'+CY+'" r="'+d/2+'" fill="#0c1520" stroke="#42b8ff" stroke-width="'+sw*1.5+'"/>';
if(fancy)g+='<circle cx="'+cx+'" cy="'+CY+'" r="'+d*0.36+'" fill="#16222d" stroke="#2c4152" stroke-width="'+sw+'"/><circle cx="'+cx+'" cy="'+CY+'" r="'+d*0.13+'" fill="#304456"/>';}
return g;
}
function pieceSvg(pc,v,cone,pd){
var W=pc.trap?Math.max(pc.w,pc.w2):pc.w,H=pc.h,m=Math.max(W,H),pad=m*0.16,sw=m/220,fs=m/13,i;
var g='<svg viewBox="0 0 '+(W+pad*2)+' '+(H+pad*2)+'" xmlns="http://www.w3.org/2000/svg">';
var x0=pad,y0=pad;
if(pc.trap){
g+='<polygon points="'+x0+','+y0+' '+(x0+pc.w)+','+y0+' '+(x0+pc.w2)+','+(y0+H)+' '+x0+','+(y0+H)+'" fill="#24384a" stroke="#9fd3ff" stroke-width="'+sw+'"/>';
}else{
g+='<rect x="'+x0+'" y="'+y0+'" width="'+W+'" height="'+H+'" fill="#24384a" stroke="#9fd3ff" stroke-width="'+sw+'"/>';
}
if(pc.front)g+=frontMarks(v,W-2*v.t,x0+v.t,y0+H/2,sw,false);
var tx='fill="#dbe9f3" font-size="'+fs+'" text-anchor="middle" font-family="Arial,sans-serif"';
function nm(t){return t?'<tspan font-size="'+(fs*0.62)+'" fill="#9fd3ff"> '+t+'</tspan>':'';}
g+='<text x="'+(x0+pc.w/2)+'" y="'+(pad*0.68)+'" '+tx+'>'+fmt(pc.w,1)+nm(pc.dw)+'</text>';
if(pc.trap)g+='<text x="'+(x0+pc.w2/2)+'" y="'+(y0+H+pad*0.8)+'" '+tx+'>'+fmt(pc.w2,1)+nm(pc.dw2)+'</text>';
g+='<text x="'+(pad*0.62)+'" y="'+(y0+H/2)+'" '+tx+' transform="rotate(-90 '+(pad*0.62)+' '+(y0+H/2)+')">'+fmt(H,1)+nm(pc.dh)+'</text>';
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
if(!hpon&&!lpon)g+='<text x="'+(W/2)+'" y="'+(mt+ph/2+20)+'" fill="#5fae86" font-size="13" text-anchor="middle" font-family="Arial,sans-serif">Filtros desligados — aperte ON no HPF ou no LPF</text>';
sv.innerHTML=g;
}
function suggest(){
var mode=$('sugmode').value,spl=$('style').value==='spl',qty=num('qty'),size=num('size'),vb,fb,msg='',warn='';
if(!(qty>=1)){qty=1;}
if(!(size>0)){$('sugmsg').innerHTML='<span style="color:#ffb2aa">Preencha o diâmetro do falante (polegadas) na parte 1.</span>';return;}
if(mode==='params'){
var fs=num('fs'),qts=num('qts'),vas=num('vas');
if(!(fs>0&&qts>0&&vas>0)){$('sugmsg').innerHTML='<span style="color:#ffb2aa">Preencha Fs, Qts e Vas na parte 1 (estão no manual do falante) ou escolha "Sugerir pelo tamanho do falante".</span>';return;}
var vflat=15*vas*Math.pow(qts,2.87),fflat=0.42*fs*Math.pow(qts,-0.9);
var tb0={8:20,10:35,12:55,15:85,18:140},ks=[8,10,12,15,18],ref=tb0[18],k;
for(k=0;k<ks.length;k++)if(size<=ks[k]){ref=tb0[ks[k]];break;}
var ebp=fs/qts;
if(qts>0.6||vflat>ref*2){
/* Falante de Qts alto (feito para caixa pequena): a fórmula clássica exagera o volume. Usa regra prática pelo Vas e pelo tamanho. */
var vp=Math.min(ref,vas*(qts>0.6?1:1.4));
if(spl){vb=vp*0.9;fb=Math.min(Math.max(fs*1.4,40),55);}
else{vb=vp*1.1;fb=Math.min(Math.max(fs*0.9,30),36);}
vb*=qty;
msg='Base: regra prática de som automotivo pelo Vas e pelo tamanho do falante.';
warn='Esse falante tem Qts '+fmt(qts,2)+' e foi feito para caixa pequena. A fórmula clássica de caixa dutada daria uns '+fmt(vflat*qty,0)+' litros, o que não faz sentido no carro, por isso usamos a regra prática. Se quiser grave mais seco, uma caixa selada também funciona bem com ele.';
}else{
if(spl){vb=vflat*0.75;fb=Math.min(Math.max(fflat*1.45,35),50);}
else{vb=vflat;fb=Math.min(Math.max(fflat,28),40);}
vb*=qty;
msg='Base: alinhamento de Thiele-Small (Vb = 15 × Vas × Qts^2,87; Fb = 0,42 × Fs × Qts^-0,9)'+(spl?', com caixa 25% menor e sintonia mais alta para mais pressão no carro.':', ajustado para som mais linear.');
if(ebp<50)warn='Fs/Qts = '+fmt(ebp,0)+': esse falante tende a se dar bem também em caixa selada.';
}
}else{
var tbl={8:20,10:35,12:55,15:85,18:140},keys=[8,10,12,15,18],base=null,i;
for(i=0;i<keys.length;i++)if(size<=keys[i]){base=tbl[keys[i]];break;}
if(base===null)base=tbl[18];
vb=base*(spl?0.9:1.1)*qty;fb=spl?42:33;
msg='Base: média prática para falante de '+size+'" em som automotivo. É um ponto de partida: com os parâmetros do manual a sugestão fica melhor.';
}
vb=Math.round(vb*10)/10;fb=Math.round(fb*10)/10;
$('net').value=vb;$('fb').value=fb;
$('sugmsg').innerHTML='<b style="color:#62f0a0">Sugestão: '+fmt(vb,1)+' litros líquidos, sintonia de '+fmt(fb,1)+' Hz.</b> '+msg+(warn?' <span style="color:#ffd54a">'+warn+'</span>':'')+' Os campos abaixo foram preenchidos e você ainda pode ajustar.';
calc();
}
$('suggest').addEventListener('click',suggest);
function shapeUI(){
var m=$('shape').value;
$('w-wext').style.display=m==='cube'?'none':'';
$('w-hext').style.display=m==='cube'?'none':'';
$('w-dtop').style.display=m==='trap'?'':'none';
$('shapehint').textContent=m==='rect'?'Deixe largura e altura em branco para a calculadora escolher, ou preencha as duas (por exemplo, para caber no porta-malas) e ela acha a profundidade.':(m==='trap'?'Informe largura, altura e a profundidade em cima: a calculadora acha a profundidade embaixo e a inclinação da traseira.':'A calculadora acha uma caixa com os três lados iguais.');
}
$('shape').addEventListener('change',function(){shapeUI();if(started)calc();});
function portUI(){
var sh=$('shelf').value==='yes',q=num('qty'),two=sh&&q===2,p=$('pos').value;
$('w-ports').style.display=sh?'none':'';
$('w-pos').style.display=two?'':'none';
$('porthint').textContent=!sh?'Duto independente: caixote retangular de madeira, com a quantidade de dutos que quiser.':(two?(p==='ends'?'Câmara separada: uma divisória no meio, cada falante com o seu duto numa ponta da caixa. Se o duto não couber reto, ele vira em L junto da traseira.':'Câmara única: um duto só, no meio da frente, entre os dois falantes, com uma divisória de cada lado.'):(q===1?'Um falante: um duto na lateral (na montagem você escolhe o lado). Se não couber reto, ele vira em L junto da traseira.':'Prateleira: um duto na lateral, com altura interna igual à da caixa. Se não couber reto, ele vira em L.'));
}
['shelf','pos'].forEach(function(id){$(id).addEventListener('change',function(){portUI();if(started)calc();});});
$('qty').addEventListener('input',portUI);
portUI();
shapeUI();
['hpon','lpon','hpf','hps','lpf','lps'].forEach(function(id){$(id).addEventListener('change',function(){drawFilt();if(started)calc();});$(id).addEventListener('input',drawFilt);});
$('fb').addEventListener('input',drawFilt);
drawFilt();
$('calculate').addEventListener('click',calc);
$('message').innerHTML='<div class="jh-hint" style="font-size:14px;margin-top:12px">Preencha os dados do alto-falante (estão no manual), escolha como quer a caixa e clique em <b>Sugerir volume e sintonia</b> ou em <b>Calcular caixa</b>.</div>';
}
if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',init);}else{init();}
})();

