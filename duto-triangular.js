/* Jholsom - duto-triangular.js */
(function(){var s=document.createElement("style");s.textContent="\n#jholsom-tricalc{box-sizing:border-box;display:block;width:100%;max-width:1480px;position:relative;margin:20px auto;padding:24px;background:#101923;color:#f3f7fb;border-radius:16px;font:15px Arial,sans-serif;line-height:1.5;clear:both}\n#jholsom-tricalc *{box-sizing:border-box}\n#jholsom-tricalc h2{font-size:27px;margin:0 0 8px;color:#fff}\n#jholsom-tricalc h3{font-size:18px;color:#dcefff;margin:0 0 14px}\n#jholsom-tricalc p{color:#b8c9d5;margin:0 0 16px}\n#jholsom-tricalc .jh-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;align-items:start}\n#jholsom-tricalc .jh-panel{background:#1b2936;border:1px solid #304456;border-radius:12px;padding:18px;margin:14px 0;min-width:0}\n#jholsom-tricalc label{display:block;font-weight:600;font-size:13px;color:#dbe9f3;margin-bottom:5px}\n#jholsom-tricalc input,#jholsom-tricalc select{display:block;width:100%;min-width:0;height:43px;border:1px solid #506579;border-radius:8px;background:#0c1520;color:#fff;padding:9px;font:inherit}\n#jholsom-tricalc input:focus,#jholsom-tricalc select:focus{outline:2px solid #42b8ff}\n#jholsom-tricalc .jh-check{display:flex;align-items:center;gap:8px;height:43px;margin-top:26px}\n#jholsom-tricalc .jh-check input{width:20px;height:20px;margin:0}\n#jholsom-tricalc .jh-check label{margin:0}\n#jholsom-tricalc .jh-hint{font-size:12px;color:#aebfcd;margin-top:8px}\n#jholsom-tricalc button{border:0;background:#087fd4;color:#fff;font-weight:bold;border-radius:9px;padding:13px 22px;cursor:pointer;font-size:16px}\n#jholsom-tricalc button:hover{background:#0a97ef}\n#jholsom-tricalc .jh-results{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin-top:15px}\n#jholsom-tricalc .jh-result{min-width:0;padding:16px;background:#102a25;border:1px solid #236d52;border-radius:10px}\n#jholsom-tricalc .jh-result small{display:block;color:#b5d8c9;font-size:12px}\n#jholsom-tricalc .jh-result strong{display:block;color:#62f0a0;font-size:24px;margin-top:6px;overflow-wrap:anywhere}\n#jholsom-tricalc .jh-result.jh-warn{background:#2c2610;border-color:#8a7322}\n#jholsom-tricalc .jh-result.jh-warn small{color:#e6d59a}\n#jholsom-tricalc .jh-result.jh-warn strong{color:#ffd54a}\n#jholsom-tricalc .jh-result.jh-bad{background:#2e1414;border-color:#8b2c2c}\n#jholsom-tricalc .jh-result.jh-bad small{color:#f0b9b9}\n#jholsom-tricalc .jh-result.jh-bad strong{color:#ff7b7b}\n#jholsom-tricalc .jh-alerts div{margin-top:10px;padding:10px 14px;border-radius:8px;background:#2c2610;border:1px solid #8a7322;color:#ffe9a6;font-size:14px}\n#jholsom-tricalc .jh-alerts div.jh-red{background:#2e1414;border-color:#8b2c2c;color:#ffc4c4}\n#jholsom-tricalc .jh-build{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:16px}\n#jholsom-tricalc table{width:100%;border-collapse:collapse;font-size:14px}\n#jholsom-tricalc th,#jholsom-tricalc td{text-align:left;padding:7px 8px;border-bottom:1px solid #304456}\n#jholsom-tricalc th{color:#9fd3ff;font-size:12px;text-transform:uppercase}\n#jholsom-tricalc td.n,#jholsom-tricalc th.n{text-align:right;white-space:nowrap}\n#jholsom-tricalc svg{width:100%;height:auto;max-height:260px;display:block}\n#jholsom-tricalc .jh-pieces{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;align-items:start}\n#jholsom-tricalc .jh-piece{background:#0c1520;border:1px solid #304456;border-radius:10px;padding:10px}\n#jholsom-tricalc .jh-pname{font-weight:700;font-size:13px;color:#dbe9f3;margin-bottom:4px}\n#jholsom-tricalc .jh-let{display:inline-block;min-width:20px;height:20px;line-height:20px;text-align:center;border-radius:50%;background:#087fd4;color:#fff;font-size:12px;margin-right:4px}\n#jholsom-tricalc .jh-pname span{color:#62f0a0;margin-left:4px}\n#jholsom-tricalc .jh-dsp{background:#05090d;border:1px solid #2a3a48;border-radius:12px;padding:12px}\n#jholsom-tricalc .jh-dsp-screen{background:#0a1a14;border:1px solid #1d4a37;border-radius:8px;margin-bottom:12px;overflow:hidden}\n#jholsom-tricalc .jh-dsp-screen svg{max-height:none}\n#jholsom-tricalc .jh-dsp-row{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}\n#jholsom-tricalc .jh-ch{background:#121c26;border:1px solid #304456;border-radius:10px;padding:10px;min-width:0}\n#jholsom-tricalc .jh-ch-head{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px}\n#jholsom-tricalc .jh-ch-head span{font:bold 20px Arial,sans-serif;color:#fff;letter-spacing:.02em}\n#jholsom-tricalc .jh-ch-head small{flex:1 1 120px;color:#aebfcd;font-size:12px;min-width:0}\n#jholsom-tricalc .jh-on{display:flex;align-items:center;margin:0;cursor:pointer}\n#jholsom-tricalc .jh-on input{position:absolute;opacity:0;width:1px;height:1px}\n#jholsom-tricalc .jh-on b{display:inline-block;padding:6px 14px;border-radius:6px;background:#2a3a48;color:#7d8e9c;font-size:13px;border:1px solid #3d5163}\n#jholsom-tricalc .jh-on input:checked+b{background:#1d6b4a;color:#c9ffe2;border-color:#62f0a0;box-shadow:0 0 8px rgba(98,240,160,.35)}\n#jholsom-tricalc .jh-on input:focus-visible+b{outline:2px solid #42b8ff}\n#jholsom-tricalc .jh-ch-body{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}\n@media(max-width:480px){#jholsom-tricalc .jh-dsp-row{grid-template-columns:minmax(0,1fr)}}\n#jholsom-tricalc td small{color:#9fd3ff;font-size:12px}\n#jholsom-tricalc .jh-note{font-size:13px;color:#b9cbd8;margin-top:14px}\n#jholsom-tricalc .jh-error{color:#ffb2aa;font-weight:bold;margin-top:12px}\n#jholsom-tricalc .jh-layout{display:grid;grid-template-columns:minmax(0,1fr);gap:0 20px}\n@media(min-width:1150px){#jholsom-tricalc .jh-layout{grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);align-items:start}#jholsom-tricalc .jh-left .jh-grid,#jholsom-tricalc .jh-right .jh-results{grid-template-columns:repeat(2,minmax(0,1fr))}#jholsom-tricalc .jh-right .jh-build{grid-template-columns:minmax(0,1fr)}#jholsom-tricalc .jh-right .jh-results{margin-top:14px}}\n@media(max-width:1050px){#jholsom-tricalc .jh-grid,#jholsom-tricalc .jh-results{grid-template-columns:repeat(3,minmax(0,1fr))}#jholsom-tricalc .jh-build{grid-template-columns:minmax(0,1fr)}}\n@media(max-width:750px){#jholsom-tricalc .jh-grid,#jholsom-tricalc .jh-results{grid-template-columns:repeat(2,minmax(0,1fr))}}\n@media(max-width:480px){#jholsom-tricalc .jh-pieces{grid-template-columns:minmax(0,1fr)}#jholsom-tricalc{padding:12px;border-radius:10px}#jholsom-tricalc .jh-panel{padding:12px}#jholsom-tricalc h2{font-size:22px}#jholsom-tricalc .jh-grid,#jholsom-tricalc .jh-results{grid-template-columns:minmax(0,1fr)}#jholsom-tricalc .jh-check{margin-top:0}}\n#jholsom-tricalc .jh-pdf-in{margin-top:16px;padding:16px 18px;border-radius:12px;background:#102a25;border:1px solid #236d52;color:#dbe9f3;font-size:15px}\n#jholsom-tricalc .jh-pdf-in button{margin-top:12px;background:#00c46a;color:#05140c;font-size:17px;width:100%}\n#jholsom-tricalc .jh-pdf-in button:hover{background:#19dd80}\n#jholsom-tricalc .jh-pdf-ok{background:#0f2a3a;border-color:#2c78a8}\n#jholsom-tricalc .jh-pdf-wait{background:#2c2610;border-color:#8a7322;color:#ffe9a6}\n#jholsom-tricalc .jh-pdf-wait button{background:#ffd54a;color:#1a1400}\n#jholsom-tricalc .jh-cut-private{display:none!important}\n#jholsom-tricalc .jh-lock{margin-top:14px;padding:12px 14px;border-radius:8px;background:#0f2a3a;border:1px solid #2c78a8;color:#cfe8ff;font-size:14px}\n#jholsom-tricalc .jh-asm svg{max-height:320px}\n#jholsom-report{display:none}\n@media print{\n@page{size:A4;margin:12mm}\nhtml body>*:not(#jholsom-report){display:none!important}\nhtml body>#jholsom-report{display:block!important}\n#jholsom-report{font:11pt Arial,sans-serif;color:#111;background:#fff;-webkit-print-color-adjust:exact;print-color-adjust:exact}\n#jholsom-report *{box-sizing:border-box}\n#jholsom-report .jr-head{display:flex;align-items:center;gap:16px;border-bottom:3px solid #087fd4;padding-bottom:8px;margin-bottom:10px}\n#jholsom-report .jr-logo{font:bold 24pt Arial,sans-serif;color:#087fd4;letter-spacing:1px}\n#jholsom-report .jr-tit{font-size:14pt;font-weight:bold}\n#jholsom-report .jr-tit small{font-size:9pt;font-weight:normal;color:#555}\n#jholsom-report h2{font-size:12pt;margin:10px 0 5px;padding:4px 8px;background:#e8f1f9;border-left:4px solid #087fd4;break-after:avoid;page-break-after:avoid}\n#jholsom-report h3{font-size:11pt;margin:10px 0 4px;break-after:avoid;page-break-after:avoid}\n#jholsom-report .jr-t{width:100%;border-collapse:collapse;font-size:9pt;margin-bottom:6px}\n#jholsom-report .jr-t td,#jholsom-report .jr-t th{border:1px solid #c5ced6;padding:3px 6px;text-align:left;vertical-align:top}\n#jholsom-report .jr-t th{background:#f0f3f6}\n#jholsom-report .jr-t .n{text-align:right;white-space:nowrap}\n#jholsom-report .jr-t tr{break-inside:avoid;page-break-inside:avoid}\n#jholsom-report .jh-let{display:inline-block;min-width:18px;height:18px;line-height:18px;text-align:center;border-radius:50%;background:#087fd4;color:#fff;font-size:9pt;font-weight:bold;margin-right:4px}\n#jholsom-report .jr-al{margin:4px 0 8px;padding-left:18px;font-size:9.5pt}\n#jholsom-report .jr-al li{margin:3px 0}\n#jholsom-report .jr-al li.jr-red{color:#b71c1c}\n#jholsom-report .jr-hint{font-size:9pt;color:#444;margin:4px 0 8px}\n#jholsom-report .jr-note{font-size:8pt;color:#666;margin:8px 0 0}\n#jholsom-report .jr-pb{break-before:page;page-break-before:always}\n#jholsom-report .jr-blk{break-inside:avoid;page-break-inside:avoid}\n#jholsom-report svg{display:block;width:100%;height:auto}\n#jholsom-report .jr-ex svg{max-height:115mm}\n#jholsom-report .jr-grafs{display:grid;grid-template-columns:1fr 1fr;gap:6px;break-inside:avoid;page-break-inside:avoid}\n#jholsom-report .jr-graf{break-inside:avoid;page-break-inside:avoid}\n#jholsom-report .jr-graf svg{max-height:62mm}\n#jholsom-report .jr-2c td{width:25%}\n#jholsom-report .jr-pieces{display:grid;grid-template-columns:1fr 1fr 1fr 1fr;gap:5px}\n#jholsom-report .jh-piece{border:1px solid #c5ced6;border-radius:6px;padding:5px;break-inside:avoid;page-break-inside:avoid}\n#jholsom-report .jh-pname{font-size:9pt;font-weight:bold;margin-bottom:2px}\n#jholsom-report .jh-pname span{color:#0a8a4a;margin-left:3px}\n#jholsom-report .jh-piece svg{max-height:45mm}\n#jholsom-report .jr-aviso{padding:40px;font-size:16pt;text-align:center}\n}\n";(document.head||document.documentElement).appendChild(s);})();

(function(){
function init(){
if(document.getElementById('jholsom-tricalc'))return;
var MARK='jholsom-duto-triangular';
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

host.innerHTML='<section id="jholsom-tricalc">'+
'<h2>CALCULADORA DE CAIXAS | DUTO TRIANGULAR | JHOLSOM</h2>'+
'<p>Caixa dutada (bass-reflex) com 4 dutos triangulares por falante, um em cada canto da frente: comprimento do duto, velocidade do ar, medidas da caixa, travamento e plano de corte.</p>'+
'<div id="jt-example" style="margin:0 0 6px;padding:10px 14px;border-radius:8px;background:#102a25;border:1px solid #236d52;color:#b5f5d0;font-size:14px"><b>Exemplo já preenchido:</b> 2 falantes JBL Tornado 15SWT-3000 (1500 W), 140 litros, sintonia de 58 Hz e dutos de 11,5 cm de cateto. Para o seu projeto, troque os dados pelos do seu falante e clique em Calcular caixa.</div>'+
'<div class="jh-layout"><div class="jh-left">'+
'<div class="jh-panel"><h3>1. Alto-falantes</h3><div class="jh-grid">'+
field('size','Diâmetro nominal (polegadas)',15,'1','30','1')+
field('power','Potência de cada falante (W RMS)',1500,'1','20000','1')+
field('qty','Quantidade de falantes',2,'1','4','1')+
field('spdisp','Deslocamento de CADA falante (litros)',6.1,'0','100','0.1')+
field('xmax','Xmax (mm)',10.6,'1','80','0.1')+
field('sd','Sd (cm²) — opcional',824,'10','5000','1')+
field('fs','Fs (Hz) — opcional',41,'1','200','0.1')+
field('qts','Qts — opcional',0.44,'0.01','5','0.001')+
field('vas','Vas (litros) — opcional',76.35,'0.01','1000','0.1')+
field('qes','Qes — opcional',0.452,'0.01','5','0.001')+
'</div><div class="jh-hint">Sd e Xmax estão no manual do falante. Sem Sd, a calculadora estima pela polegada. Fs, Qts e Vas servem para a sugestão automática de caixa, na parte 2.</div></div>'+
'<div class="jh-panel"><h3>2. Caixa e sintonia</h3>'+
'<div class="jh-grid">'+
select('sugmode','Não sabe o volume e a sintonia?',[['params','Sugerir pelos parâmetros (Fs, Qts, Vas)'],['size','Sugerir pelo tamanho do falante']],'params')+
select('style','Estilo do som',[['spl','Grave forte (pressão)'],['sq','Som de qualidade (SQ)']],'spl')+
'<div><label>&nbsp;</label><button id="jt-suggest" type="button" style="width:100%;height:43px;padding:0 12px;font-size:14px;background:#1d6b4a">SUGERIR VOLUME E SINTONIA</button></div>'+
'</div><div id="jt-sugmsg" class="jh-hint"></div>'+
'<div class="jh-grid" style="margin-top:14px">'+
field('net','Volume líquido desejado (litros, total)',140,'1','2000','0.1')+
field('fb','Sintonia desejada Fb (Hz)',58,'10','200','0.1')+
select('trav','Travamento interno',[['auto','Automático (pelo tamanho do falante)'],['h','1 travessa horizontal'],['x','Cruz (horizontal + vertical)'],['none','Sem travamento']],'auto')+
field('brace','Outros reforços extras (litros)',0,'0','200','0.1')+
field('other','Outros deslocamentos internos (litros)',0,'0','200','0.1')+
'</div><div class="jh-hint">Com mais de um falante, o volume é o total da caixa: cada câmara fica com a sua parte. Travamento automático: até 12" leva uma travessa horizontal; 15" e 18" levam uma cruz (barra horizontal e vertical inteiras, cruzadas no meio). O volume das travessas já é descontado.</div></div>'+
'<div class="jh-panel"><h3>3. Dutos triangulares</h3><div class="jh-grid">'+
field('cat','Cateto do duto (cm)',11.5,'2','40','0.1')+
'</div><div class="jh-hint">4 dutos por falante, um em cada canto da frente, em prateleira: uma tábua fecha o canto a 45°, e a tampa, o fundo e a lateral (ou a divisória) fazem as outras paredes. O cateto é cada um dos dois lados iguais do triângulo, medido por dentro. Cateto maior: duto mais comprido e ar mais lento.</div></div>'+
'<div class="jh-panel"><h3>4. Madeira e medidas</h3><div class="jh-grid">'+
field('wood','Espessura da madeira (mm)',15,'3','60','1')+
'<div class="jh-check"><input id="jt-double" type="checkbox"><label for="jt-double">Frente dupla</label></div>'+
field('wext','Largura externa (cm)',"",'10','400','0.1')+
field('hext','Altura externa (cm)',"",'10','300','0.1')+
'</div><div class="jh-hint">Deixe largura e altura em branco para a calculadora escolher (câmara quadrada do tamanho do falante), ou preencha as duas (por exemplo, para caber no porta-malas) e ela acha a profundidade. Com 2 falantes ou mais, cada um fica na sua câmara, separadas por divisória.</div></div>'+
'<div class="jh-panel"><h3>5. Crossover (igual processador de áudio)</h3>'+
'<div class="jh-dsp">'+
'<div class="jh-dsp-screen"><svg id="jt-fscreen" viewBox="0 0 600 120" xmlns="http://www.w3.org/2000/svg"></svg></div>'+
'<div class="jh-dsp-row">'+
'<div class="jh-ch"><div class="jh-ch-head"><span>HPF</span><small>passa-alta · corte de baixo (subsônico)</small><label class="jh-on"><input id="jt-hpon" type="checkbox"><b>ON</b></label></div>'+
'<div class="jh-ch-body">'+field('hpf','Frequência (Hz)',30,'5','500','1')+select('hps','Inclinação',[['6','6 dB/oit'],['12','12 dB/oit'],['18','18 dB/oit'],['24','24 dB/oit'],['36','36 dB/oit'],['48','48 dB/oit']],'24')+'</div></div>'+
'<div class="jh-ch"><div class="jh-ch-head"><span>LPF</span><small>passa-baixa · corte de cima</small><label class="jh-on"><input id="jt-lpon" type="checkbox"><b>ON</b></label></div>'+
'<div class="jh-ch-body">'+field('lpf','Frequência (Hz)',80,'20','500','1')+select('lps','Inclinação',[['6','6 dB/oit'],['12','12 dB/oit'],['18','18 dB/oit'],['24','24 dB/oit'],['36','36 dB/oit'],['48','48 dB/oit']],'24')+'</div></div>'+
'</div></div>'+
'<div class="jh-hint">O grave toca entre o HPF e o LPF. Comece com o HPF um pouco abaixo da sintonia da caixa e o LPF entre 70 e 100 Hz. Os gráficos da parte 7 mudam na hora; a linha cinza é o resultado sem filtro.</div></div>'+
'<button id="jt-calculate" type="button">CALCULAR CAIXA</button>'+
'<div id="jt-message" role="status"></div>'+
'</div><div class="jh-right">'+
'<div class="jh-results" id="jt-results"></div>'+
'<div class="jh-alerts" id="jt-alerts"></div>'+
'<div id="jt-buildwrap"></div>'+
'<div id="jt-pdf" class="jh-pdf"></div>'+
'</div></div>'+
'<div class="jh-note">Comprimento do duto pelo método de Helmholtz (som a 340 m/s). Os 4 dutos de cada câmara são calculados juntos, pela área total e pelo raio equivalente (correção de 1,38 × raio). Com mais de um falante, cada câmara tem a sua parte do volume e os seus 4 dutos. Velocidade do ar estimada no pior caso: falante na excursão máxima (Xmax) perto da sintonia. Até 5% da velocidade do som (≈17 m/s) é tranquilo; acima de 8% (≈27 m/s) o duto tende a assoprar. O volume das tábuas dos dutos, da divisória e das travessas já é descontado. Os valores são aproximados: confira antes de cortar.</div>'+
'<div class="jh-note">Desenvolvida pela Jholsom com auxílio do Claude (Anthropic). Fórmula de sintonia Helmholtz: cálculo principal revisado com auxílio do ChatGPT (OpenAI). Os modelos de resposta acústica e excursão são estimativas de projeto.</div>'+
'</section>';

function field(id,label,value,min,max,step){
return '<div id="jt-w-'+id+'"><label for="jt-'+id+'">'+label+'</label><input id="jt-'+id+'" type="number" inputmode="decimal" value="'+value+'" min="'+min+'" max="'+max+'" step="'+step+'"></div>';
}
function select(id,label,opts,selected){
var h='<div><label for="jt-'+id+'">'+label+'</label><select id="jt-'+id+'">',i;
for(i=0;i<opts.length;i++)h+='<option value="'+opts[i][0]+'"'+(opts[i][0]===selected?' selected':'')+'>'+opts[i][1]+'</option>';
return h+'</select></div>';
}
function $(id){return document.getElementById('jt-'+id);}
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
var started=false;
function calc(){
started=true;
['brace','other'].forEach(function(id){if($(id).value.trim()==='')$(id).value=0;});
var req=['size','power','qty','spdisp','xmax','net','fb','brace','other','cat','wood'],v={},i;
for(i=0;i<req.length;i++){v[req[i]]=check(req[i]);if(v[req[i]]===null)return;}
if(v.qty%1){fail('A quantidade de falantes precisa ser inteira.');return;}
v.sd=0;
if($('sd').value.trim()!==''){v.sd=check('sd');if(v.sd===null)return;}
var dbl=$('double').checked,n=v.qty,t=v.wood/10,fronts=dbl?2:1,ft=fronts*t,c=v.cat,S2=Math.SQRT2;
var wB=$('wext').value.trim()==='',hB=$('hext').value.trim()==='';
if(wB!==hB){fail('Preencha a largura e a altura externas, ou deixe as duas em branco para a calculadora escolher.');return;}
var fixed=!wB;
if(fixed){v.wext=check('wext');if(v.wext===null)return;v.hext=check('hext');if(v.hext===null)return;}

/* Duto: 4 triangulares por câmara, calculados juntos (área total e raio equivalente) */
var Ac=4*c*c/2/10000,radius=Math.sqrt(Ac/Math.PI),w=2*Math.PI*v.fb,Vc=v.net/n/1000;
var effLen=Ac*Math.pow(340/w,2)/Vc;
var len=effLen-1.377*radius,Lcm=len*100;
if(len<=0){fail('Esta combinação exige comprimento de duto zero ou negativo. Diminua o cateto do duto, ou aumente o volume ou a sintonia.');return;}
var k=c+t*S2,hyp=c*S2,Zb=k*S2;
if(Lcm<=ft){fail('O duto ficou mais curto que a espessura da frente. Aumente o cateto do duto.');return;}
var ductC=4*(k*k/2)*(Lcm-ft)/1000;

/* Velocidade do ar (por câmara: um falante e os seus 4 dutos) */
var sdEst=!(v.sd>0);
var sdcm=sdEst?Math.PI*Math.pow(0.41*v.size*2.54,2):v.sd;
var volVel=w*(sdcm/10000)*(v.xmax/1000);
var vel=volVel/Ac,pct=vel/343*100;
var velCls=pct<=5?'':(pct<=8?'jh-warn':'jh-bad');
var cMin=Math.sqrt(volVel/17*10000/2);

/* Medidas */
var cone=v.size*2.54,A,Hi;
if(fixed){Hi=v.hext-2*t;A=(v.wext-(n+1)*t)/n;
if(A<=0||Hi<=0){fail('Largura ou altura externa pequena demais para essa espessura de madeira.');return;}}
else{A=Math.max(cone+5.9,k+S2*(cone/2+2));Hi=A;}
if(2*k>=Math.min(A,Hi)-2){fail('O cateto do duto ficou grande demais para a frente de '+fmt(A,1)+' × '+fmt(Hi,1)+' cm de cada câmara. Diminua o cateto ou aumente a caixa.');return;}
var tm=$('trav').value,bw=v.size>=15?7:6,hLen=0,nH=0,nV=0;
if(tm==='auto')tm=v.size>=15?'x':'h';
if(tm==='x'){hLen=A;nH=1;nV=1;}else if(tm==='h'){hLen=A;nH=1;}
var brC=((nH*hLen+nV*Hi)*bw*t-(tm==='x'?t*t*bw:0))/1000;
var grossC=v.net/n+v.spdisp+(v.brace+v.other)/n+ductC+brC;
var Di=grossC*1000/(A*Hi);
var C=Di+ft,We=n*A+(n+1)*t,He=Hi+2*t,De=C+t;
var gross=grossC*n,portVol=ductC*n,brVol=brC*n,spkVol=n*v.spdisp;
v.n=n;v.A=A;v.Hi=Hi;v.Di=Di;v.k=k;v.c=c;v.t=t;v.ft=ft;v.C=C;v.L=Lcm;v.trav={m:tm,bw:bw};

/* Cards */
$('message').innerHTML='';
$('results').innerHTML=
card('Comprimento físico de CADA duto',fmt(Lcm,1)+' cm')+
card('Dutos triangulares','4 por falante, '+(4*n)+' no total')+
card('Velocidade do ar no duto',fmt(vel,1)+' m/s ('+fmt(pct,1)+'%)',velCls)+
card('Volume ocupado pelos dutos',fmt(portVol,2)+' L')+
card('Volume ocupado pelos falantes',fmt(spkVol,2)+' L')+
(tm!=='none'?card('Travamento ('+(tm==='x'?'cruz':'1 travessa')+')',fmt(brVol,2)+' L descontados'):'')+
card('Volume interno bruto',fmt(gross,1)+' L')+
card('Medidas externas (L × A × P)',fmt(We,1)+' × '+fmt(He,1)+' × '+fmt(De,1)+' cm')+
card('Área dos 4 dutos de cada câmara',fmt(Ac*10000,1)+' cm²')+
card('Potência RMS total',fmt(n*v.power,0)+' W');

/* Alertas */
var al=[];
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
if(pct>8)al.push(['jh-red','O duto vai assoprar: ar a '+fmt(vel,1)+' m/s. Use cateto de pelo menos '+fmt(cMin,1)+' cm.']);
else if(pct>5)al.push(['','Velocidade do ar no limite ('+fmt(vel,1)+' m/s). Para ficar tranquilo, o ideal seria cateto de pelo menos '+fmt(cMin,1)+' cm.']);
if(sdEst)al.push(['','Sd não informado: usado '+fmt(sdcm,0)+' cm², estimado pela polegada. Com o Sd do manual a velocidade do ar fica mais precisa.']);
if(Lcm-ft+c>Di)al.push(['jh-red','O duto ('+fmt(Lcm,1)+' cm) não cabe reto na profundidade da câmara ('+fmt(Di,1)+' cm atrás da frente), deixando uma folga do tamanho do cateto até a traseira. Diminua o cateto, aumente o volume ou use uma caixa mais funda.']);
var rIn=Math.min(A/2,Hi/2,(A/2+Hi/2-k)/S2);
if(cone/2>rIn)al.push(['jh-red','O falante de '+v.size+'" ('+fmt(cone,1)+' cm) não cabe na frente entre os dutos: sobra um círculo de uns '+fmt(2*rIn,1)+' cm. Aumente a largura e a altura ou diminua o cateto.']);
if(tm!=='none')al.push(['','Travamento: '+(tm==='x'?'cruz no meio da profundidade, uma barra vertical de '+fmt(Hi,1)+' cm e uma horizontal de '+fmt(hLen,1)+' cm, cruzadas no meio com encaixe a meia-madeira':'uma travessa horizontal de '+fmt(hLen,1)+' cm no meio da profundidade')+(n>1?', em cada câmara':'')+', com barras de '+bw+' cm × '+fmt(t*10,0)+' mm. Confira se o ímã do falante não encosta nela.']);
if(n>1)al.push(['','Câmaras separadas: '+(n-1)+' divisória'+(n>2?'s':'')+' de frente a traseira. Cada câmara tem '+fmt(v.net/n,1)+' L líquidos, um falante e 4 dutos, um em cada canto.']);
var ah='';for(i=0;i<al.length;i++)ah+='<div class="'+al[i][0]+'">'+al[i][1]+'</div>';
$('alerts').innerHTML=ah;

/* Plano de corte */
var P=[];
P.push({n:'Frente com os cantos cortados'+(dbl?' (dupla)':''),q:n*fronts,w:A,h:Hi,oct:1,front:1,k:'F',dw:'largura',dh:'altura'});
P.push({n:'Tampo e fundo',q:2,w:We,h:C,k:'T',dw:'largura',dh:'profundidade'});
P.push({n:'Laterais',q:2,w:C,h:Hi,k:'S',dw:'profundidade',dh:'altura'});
if(n>1)P.push({n:'Divisória (separa as câmaras)',q:n-1,w:C,h:Hi,k:'CT',dw:'profundidade',dh:'altura'});
P.push({n:'Traseira',q:1,w:We,h:He,k:'K',dw:'largura',dh:'altura'});
P.push({n:'Tábua do duto (bordas a 45°)',q:4*n,w:Lcm,h:Zb,k:'D',dw:'comprimento',dh:'largura'});
if(tm!=='none'){P.push({n:'Travessa horizontal ('+bw+' cm de largura)',q:nH*n,w:hLen,h:bw,k:'TH',dw:'comprimento',dh:'largura'});if(nV)P.push({n:'Travessa vertical ('+bw+' cm de largura)',q:nV*n,w:Hi,h:bw,k:'TV',dw:'comprimento',dh:'largura'});}
var tb='',area=0,dr='';
for(i=0;i<P.length;i++){
var pc=P[i],med=fmt(pc.w,1)+' × '+fmt(pc.h,1)+' cm'+(pc.oct?'<br><small>cantos: corte de '+fmt(k,1)+' cm em cada lado</small>':'');
area+=pc.q*pc.w*pc.h/10000;
var L=String.fromCharCode(65+i);pc.L=L;
tb+='<tr><td><b class="jh-let">'+L+'</b> '+pc.n+'</td><td class="n">'+pc.q+'×</td><td class="n">'+med+'</td></tr>';
dr+='<div class="jh-piece"><div class="jh-pname"><b class="jh-let">'+L+'</b> '+pc.n+' <span>'+pc.q+'×</span></div>'+pieceSvg(pc,v)+'</div>';
}
$('buildwrap').innerHTML='<div class="jh-panel" id="jt-p-draw"><h3>6. Desenho da caixa</h3>'+
'<table><tr><th>Medidas externas</th><th class="n">cm</th></tr><tr><td>Largura</td><td class="n">'+fmt(We,1)+'</td></tr><tr><td>Altura</td><td class="n">'+fmt(He,1)+'</td></tr><tr><td>Profundidade</td><td class="n">'+fmt(De,1)+'</td></tr></table>'+
'<h3 style="margin-top:18px">Montagem (vista explodida)</h3>'+explodedSvg(We,He,De,C,P,v)+
'<div class="jh-hint">As letras são as mesmas da lista de peças do plano de corte.</div>'+
'<h3 style="margin-top:18px">Caixa montada (medidas por fora)</h3><div class="jh-asm">'+assembledSvg(We,He,De,v)+'</div>'+
'<div class="jh-lock"><b>Plano de corte completo no PDF:</b> medidas internas, lista de peças com as medidas de corte, tábuas dos dutos e desenho de cada peça. Use o botão BAIXAR PROJETO EM PDF logo abaixo.</div>'+
'</div>'+
'<div class="jh-panel jh-cut-private" id="jt-p-cut" hidden><h3>Medidas e plano de corte</h3>'+
'<table><tr><th>Medida</th><th class="n">Externa</th><th class="n">Interna</th></tr>'+
'<tr><td>Largura'+(n>1?' (cada câmara por dentro)':'')+'</td><td class="n">'+fmt(We,1)+' cm</td><td class="n">'+fmt(A,1)+' cm</td></tr>'+
'<tr><td>Altura</td><td class="n">'+fmt(He,1)+' cm</td><td class="n">'+fmt(Hi,1)+' cm</td></tr>'+
'<tr><td>Profundidade (por dentro: atrás da frente)</td><td class="n">'+fmt(De,1)+' cm</td><td class="n">'+fmt(Di,1)+' cm</td></tr>'+
'<tr><td>Duto: cateto / hipotenusa</td><td class="n">'+fmt(c,1)+' cm</td><td class="n">'+fmt(hyp,1)+' cm</td></tr>'+
'</table><br><table><tr><th>Peça (MDF '+v.wood+' mm)</th><th class="n">Qtde</th><th class="n">Medida</th></tr>'+tb+
'<tr><td><b>Total de chapa</b></td><td></td><td class="n"><b>'+fmt(area,2)+' m²</b></td></tr></table>'+
'<div class="jh-hint">Ordem de montagem: tampo e fundo vão inteiros, na largura toda da caixa. As laterais'+(n>1?' e a divisória':'')+' encaixam entre o tampo e o fundo, e a traseira inteira fecha por trás. A frente de cada câmara vai embutida, rente à borda, com os 4 cantos cortados a 45° ('+fmt(k,1)+' cm em cada lado do canto, '+fmt(Zb,1)+' cm na diagonal). As tábuas dos dutos ('+fmt(Lcm,1)+' × '+fmt(Zb,1)+' cm, bordas chanfradas a 45°) fecham cada canto, encostadas no corte da frente, e o triângulo que sobra no canto é o duto ('+fmt(c,1)+' cm de cateto). Peças da mesma linha saem idênticas: dá para cortar juntas. Acrescente a perda de serra e confira o furo do falante no manual.</div>'+
'<div class="jh-pieces">'+dr+'</div>'+
'</div>'+graphs(v,len);
}

function octPts(x0,y0,A,H,k){return [[x0+k,y0],[x0+A-k,y0],[x0+A,y0+k],[x0+A,y0+H-k],[x0+A-k,y0+H],[x0+k,y0+H],[x0,y0+H-k],[x0,y0+k]];}

function explodedSvg(We,He,De,C,P,v){
var t=v.t,ft=v.ft,A=v.A,Hi=v.Hi,k=v.k,c=v.c,n=v.n,e=Math.max(We,He,De)*0.16,i,j,Lk={};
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
var x0=t+ch*(A+t),y0=t,op=octPts(x0,y0,A,Hi,k),b=[];
for(j=0;j<8;j++)b.push([op[j][0],op[j][1],0]);
pcs.push({g:{base:b,T:[0,0,v.ft]},o:[0,0,-e*1.3],L:Lk.F,front:1,cx:x0+A/2,cy:y0+Hi/2,lx:x0+A*0.86,ly:y0+Hi*0.86,an:(ch===0?[x0+A*0.5,y0+Hi*0.03,0]:null)});
var cr=[[x0,y0,1,1],[x0+A,y0,-1,1],[x0+A,y0+Hi,-1,-1],[x0,y0+Hi,1,-1]];
for(j=0;j<4;j++){var X=cr[j][0],Y=cr[j][1],sx=cr[j][2],sy=cr[j][3];
pcs.push({g:{base:[[X+sx*c,Y,0],[X+sx*k,Y,0],[X,Y+sy*k,0],[X,Y+sy*c,0]],T:[0,0,v.L]},o:[0,0,-e*0.45],L:Lk.D,an:(ch===0&&j===3?[X+sx*k*0.5,Y+sy*k*0.5,v.L*0.15]:null)});}
if(v.trav.m!=='none'){var bw=v.trav.bw,zc=ft+v.Di/2,bz0=zc-bw/2,bz1=zc+bw/2,yc=He/2,a=x0,bb=x0+A,mm=(a+bb)/2;
if(v.trav.m==='x'){pcs.push({g:box(mm-t/2,mm+t/2,t,He-t,bz0,bz1),o:[0,0,0],L:Lk.TV,an:(ch===n-1?[mm,He-t,bz1]:null)});pcs.push({g:box(a,bb,yc-t/2,yc+t/2,bz0,bz1),o:[0,0,0],L:Lk.TH,an:(ch===n-1?[bb-A*0.15,yc,bz1]:null)});}
else pcs.push({g:box(a,bb,yc-t/2,yc+t/2,bz0,bz1),o:[0,0,0],L:Lk.TH,an:(ch===n-1?[bb-A*0.15,yc,bz1]:null)});}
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
if(pcs[i].front){var c0=pr([pcs[i].cx,pcs[i].cy,pcs[i].o[2]]);g+='<circle cx="'+c0[0]+'" cy="'+c0[1]+'" r="'+v.size*2.54*0.46+'" fill="#0c1520" stroke="#42b8ff" stroke-width="'+sw*1.5+'"/>';}
if(LEAD[pcs[i].L]&&!pcs[i].an)continue;
var key=pcs[i].an?pcs[i].L+'#lead':pcs[i].L+'@'+Math.round(pcs[i].lp[0]/(fs*2))+'_'+Math.round(pcs[i].lp[1]/(fs*2));
if(!seen[key]&&pcs[i].L){seen[key]=1;var cx=pcs[i].lp[0],cy=pcs[i].lp[1];
if(pcs[i].an){lab+='<line x1="'+cx+'" y1="'+cy+'" x2="'+pcs[i].lab[0]+'" y2="'+pcs[i].lab[1]+'" stroke="#ffd54a" stroke-width="'+sw*1.4+'"/><circle cx="'+cx+'" cy="'+cy+'" r="'+sw*2.2+'" fill="#ffd54a"/>';cx=pcs[i].lab[0];cy=pcs[i].lab[1];}
lab+='<circle cx="'+cx+'" cy="'+cy+'" r="'+fs*0.75+'" fill="#087fd4" stroke="#fff" stroke-width="'+sw+'"/><text x="'+cx+'" y="'+(cy+fs*0.35)+'" fill="#fff" font-size="'+fs+'" font-weight="bold" text-anchor="middle" font-family="Arial,sans-serif">'+pcs[i].L+'</text>';}
}
return g+lab+'</svg>';
}

function frontFace(v,X0,Y0,sgn,sw,fancy){
/* desenha as frentes no plano: X0,Y0 = canto de baixo à esquerda da caixa por fora; sgn=-1 inverte o eixo y (SVG) */
var t=v.t,A=v.A,Hi=v.Hi,k=v.k,c=v.c,g='',ch,j,d=v.size*2.54*0.92;
function P(x,y){return (X0+x).toFixed(2)+','+(Y0+sgn*y).toFixed(2);}
for(ch=0;ch<v.n;ch++){
var x0=t+ch*(A+t),y0=t,op=octPts(x0,y0,A,Hi,k),s='';
g+='<polygon points="'+P(x0,y0)+' '+P(x0+A,y0)+' '+P(x0+A,y0+Hi)+' '+P(x0,y0+Hi)+'" fill="#000"/>';
var cr=[[x0,y0,1,1],[x0+A,y0,-1,1],[x0+A,y0+Hi,-1,-1],[x0,y0+Hi,1,-1]];
for(j=0;j<4;j++){var X=cr[j][0],Y=cr[j][1],sx=cr[j][2],sy=cr[j][3];
g+='<polygon points="'+P(X+sx*c,Y)+' '+P(X+sx*k,Y)+' '+P(X,Y+sy*k)+' '+P(X,Y+sy*c)+'" fill="#5d7a92" stroke="#62f0a0" stroke-width="'+sw+'"/>';}
for(j=0;j<8;j++)s+=(j?' ':'')+P(op[j][0],op[j][1]);
g+='<polygon points="'+s+'" fill="#46627a" stroke="#9fd3ff" stroke-width="'+sw+'"/>';
var cx=X0+x0+A/2,cy=Y0+sgn*(y0+Hi/2);
g+='<circle cx="'+cx+'" cy="'+cy+'" r="'+d/2+'" fill="#0c1520" stroke="#42b8ff" stroke-width="'+sw*1.5+'"/>';
if(fancy)g+='<circle cx="'+cx+'" cy="'+cy+'" r="'+d*0.36+'" fill="#16222d" stroke="#2c4152" stroke-width="'+sw+'"/><circle cx="'+cx+'" cy="'+cy+'" r="'+d*0.13+'" fill="#304456"/>';
}
return g;
}

function assembledSvg(We,He,De,v){
var ca=Math.cos(0.65),sa=Math.sin(0.65),kk=0.55,i;
function pr(p){return [p[0]+kk*p[2]*ca,-p[1]-kk*p[2]*sa];}
function poly(pts,fill){var d='';for(var j=0;j<pts.length;j++){var q=pr(pts[j]);d+=(j?' ':'')+q[0].toFixed(2)+','+q[1].toFixed(2);}return '<polygon points="'+d+'" fill="'+fill+'" stroke="#9fd3ff" stroke-width="'+sw+'" stroke-linejoin="round"/>';}
var all=[[0,0,0],[We,0,0],[We,He,0],[0,He,0],[0,He,De],[We,He,De],[We,0,De]],minx=1e9,miny=1e9,maxx=-1e9,maxy=-1e9;
for(i=0;i<all.length;i++){var q=pr(all[i]);minx=Math.min(minx,q[0]);maxx=Math.max(maxx,q[0]);miny=Math.min(miny,q[1]);maxy=Math.max(maxy,q[1]);}
var m=Math.max(maxx-minx,maxy-miny),pad=m*0.17,sw=m/300,fs=m/15;
var g='<svg viewBox="'+(minx-pad)+' '+(miny-pad)+' '+(maxx-minx+pad*2)+' '+(maxy-miny+pad*2)+'" xmlns="http://www.w3.org/2000/svg">';
g+=poly([[We,0,0],[We,He,0],[We,He,De],[We,0,De]],'#33495c');
g+=poly([[0,He,0],[We,He,0],[We,He,De],[0,He,De]],'#5d7a92');
g+=poly([[0,0,0],[We,0,0],[We,He,0],[0,He,0]],'#46627a');
g+=frontFace(v,0,0,-1,sw,true);
var tx='fill="#dbe9f3" font-size="'+fs+'" font-family="Arial,sans-serif" text-anchor="middle"';
function lab(a,b,off,txt,rot){var p1=pr(a),p2=pr(b),mx=(p1[0]+p2[0])/2+off[0],my=(p1[1]+p2[1])/2+off[1];var r=rot?Math.atan2(p2[1]-p1[1],p2[0]-p1[0])*180/Math.PI:0;if(r>90)r-=180;if(r<-90)r+=180;return '<text x="'+mx+'" y="'+my+'" '+tx+(r?' transform="rotate('+r.toFixed(1)+' '+mx+' '+my+')"':'')+'>'+txt+'</text>';}
function nm(t){return '<tspan font-size="'+(fs*0.62)+'" fill="#9fd3ff"> '+t+'</tspan>';}
g+=lab([0,0,0],[We,0,0],[0,fs*1.3],fmt(We,1)+nm('largura'),0);
g+='<text x="'+(pr([0,He/2,0])[0]-fs*0.6)+'" y="'+pr([0,He/2,0])[1]+'" '+tx+' transform="rotate(-90 '+(pr([0,He/2,0])[0]-fs*0.6)+' '+pr([0,He/2,0])[1]+')">'+fmt(He,1)+nm('altura')+'</text>';
g+=lab([We,0,0],[We,0,De],[fs*0.9,fs*0.6],fmt(De,1)+nm('profundidade'),1);
return g+'</svg>';
}

function pieceSvg(pc,v){
var W=pc.w,H=pc.h,m=Math.max(W,H),pad=m*0.16,sw=m/220,fs=m/13;
var g='<svg viewBox="0 0 '+(W+pad*2)+' '+(H+pad*2)+'" xmlns="http://www.w3.org/2000/svg">';
var x0=pad,y0=pad;
if(pc.oct){var op=octPts(x0,y0,W,H,v.k),s='',j;for(j=0;j<8;j++)s+=(j?' ':'')+op[j][0]+','+op[j][1];
g+='<rect x="'+x0+'" y="'+y0+'" width="'+W+'" height="'+H+'" fill="none" stroke="#506579" stroke-width="'+sw+'" stroke-dasharray="'+sw*4+' '+sw*3+'"/>';
g+='<polygon points="'+s+'" fill="#24384a" stroke="#9fd3ff" stroke-width="'+sw+'"/>';
g+='<circle cx="'+(x0+W/2)+'" cy="'+(y0+H/2)+'" r="'+v.size*2.54*0.46+'" fill="#0c1520" stroke="#42b8ff" stroke-width="'+sw*1.5+'"/>';
g+='<text x="'+(x0+v.k/2)+'" y="'+(y0+v.k/2+fs*0.3)+'" fill="#62f0a0" font-size="'+fs*0.7+'" text-anchor="middle" font-family="Arial,sans-serif">'+fmt(v.k,1)+'</text>';
}else{
g+='<rect x="'+x0+'" y="'+y0+'" width="'+W+'" height="'+H+'" fill="#24384a" stroke="#9fd3ff" stroke-width="'+sw+'"/>';
}
var tx='fill="#dbe9f3" font-size="'+fs+'" text-anchor="middle" font-family="Arial,sans-serif"';
function nm(t){return t?'<tspan font-size="'+(fs*0.62)+'" fill="#9fd3ff"> '+t+'</tspan>':'';}
g+='<text x="'+(x0+W/2)+'" y="'+(pad*0.68)+'" '+tx+'>'+fmt(W,1)+nm(pc.dw)+'</text>';
g+='<text x="'+(pad*0.62)+'" y="'+(y0+H/2)+'" '+tx+' transform="rotate(-90 '+(pad*0.62)+' '+(y0+H/2)+')">'+fmt(H,1)+nm(pc.dh)+'</text>';
return g+'</svg>';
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
else if(maxX>v.xmax)al2='<div class="jh-alerts"><div>O cone chega a '+fmt(maxX,1)+' mm perto de '+fmt(fMaxX,0)+' Hz: passa do Xmax ('+fmt(v.xmax,1)+' mm), mas fica abaixo do limite mecânico estimado (cerca de '+fmt(xl,0)+' mm). Não estraga o falante; só aumenta um pouco a distorção nessa faixa na potência máxima. '+(below?fix:'')+'</div></div>';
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
['hpon','lpon','hpf','hps','lpf','lps'].forEach(function(id){$(id).addEventListener('change',function(){drawFilt();if(started)calc();});$(id).addEventListener('input',drawFilt);});
$('fb').addEventListener('input',drawFilt);
$('trav').addEventListener('change',function(){if(started)calc();});
drawFilt();
$('calculate').addEventListener('click',calc);
calc();
/* ===== PDF pago (Mercado Pago) ===== */
var PDF_LINK='https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=623754243-f6b4a1d0-b8d1-4164-8dce-00bc763e5279';
var PDF_PRECO='4,45',PDF_KEY='jhTriProjeto';
function stSet(k,val){try{localStorage.setItem(k,val);}catch(e){}}
function stGet(k){try{return localStorage.getItem(k);}catch(e){return null;}}
function snap(){var o={},els=document.querySelectorAll('#jholsom-tricalc input,#jholsom-tricalc select'),i,e;for(i=0;i<els.length;i++){e=els[i];if(!e.id)continue;o[e.id]=e.type==='checkbox'?(e.checked?1:0):e.value;}return JSON.stringify(o);}
function restore(s){var o,k,e,ev;try{o=JSON.parse(s);}catch(x){return false;}if(!o)return false;
for(k in o){if(!o.hasOwnProperty(k))continue;e=document.getElementById(k);if(!e)continue;if(e.type==='checkbox')e.checked=!!o[k];else e.value=o[k];
try{ev=document.createEvent('HTMLEvents');ev.initEvent('change',true,false);e.dispatchEvent(ev);ev=document.createEvent('HTMLEvents');ev.initEvent('input',true,false);e.dispatchEvent(ev);}catch(x){}}
return true;}
function qp(n){var m=new RegExp('[?&]'+n+'=([^&#]*)').exec(window.location.search);return m?decodeURIComponent(m[1]):'';}
function pdfBox(pago){var b=$('pdf');if(!b)return;
if(pago){b.innerHTML='<div class="jh-pdf-in jh-pdf-ok"><b>Pagamento aprovado. Obrigado!</b><br>Na janela de impressão, escolha <b>Salvar como PDF</b> no lugar da impressora.<br><button type="button" id="jt-pdfprint">SALVAR / IMPRIMIR PROJETO EM PDF</button></div>';
$('pdfprint').addEventListener('click',function(){if(repProj&&snap()!==repProj){restore(repProj);drawFilt();calc();}buildReport(true);repHide();window.print();setTimeout(repShow,500);});}
else{b.innerHTML='<div class="jh-pdf-in"><b>Quer o projeto completo em PDF?</b> Medidas, plano de corte, desenhos e gráficos, prontos para imprimir ou levar para a marcenaria.<br><button type="button" id="jt-pdfbuy">BAIXAR PROJETO EM PDF – R$ '+PDF_PRECO+'</button><div class="jh-hint">O pagamento é feito pelo Mercado Pago. Depois de aprovado, você volta automaticamente para esta página com o seu projeto, pronto para salvar em PDF. Use no mesmo aparelho e navegador.</div><div id="jt-pdfmsg"></div></div>';
$('pdfbuy').addEventListener('click',function(){
if(!started||$('message').textContent.replace(/\s/g,'')!==''){$('pdfmsg').innerHTML='<div class="jh-hint" style="color:#ffd54a">Calcule a caixa primeiro, sem erros, e depois clique aqui.</div>';return;}
stSet(PDF_KEY,snap());
if(!PDF_LINK){$('pdfmsg').innerHTML='<div class="jh-hint" style="color:#ffd54a">Pagamento em configuração. Tente novamente mais tarde.</div>';return;}
window.location.href=PDF_LINK;});}}
/* ===== Relatório para impressão (folha branca, A4) ===== */
var REP_CORES=[['#9fd3ff','#1f4e79'],['#304456','#c9d3dc'],['#aebfcd','#444444'],['#5d7a92','#c9d6e2'],['#46627a','#dbe5ee'],['#33495c','#b7c7d6'],['#24384a','#e9eff4'],['#2c4152','#d5dfe8'],['#4f6b82','#c3d1de'],['#16222d','#a9b8c6'],['#dbe9f3','#111111'],['#62f0a0','#0a8a4a'],['#ffd54a','#b8860b'],['#42b8ff','#0a6fb8'],['#0c1520','#ffffff'],['#ff7b7b','#c62828'],['#506579','#8899aa'],['#9fb3c4','#666666'],['#c58cff','#7b3fbf'],['#05080a','#ffffff'],['#101923','#ffffff'],['#1b2936','#f4f7fa']];
function repCor(h){var i,re;for(i=0;i<REP_CORES.length;i++){re=new RegExp(REP_CORES[i][0]+'(?![0-9a-fA-F])','gi');h=h.replace(re,'@@'+i+'@@');}
for(i=0;i<REP_CORES.length;i++){h=h.split('@@'+i+'@@').join(REP_CORES[i][1]);}return h;}
function repEsc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
function repTxt(el){return el?(el.textContent||'').replace(/\s+/g,' ').replace(/^\s|\s$/g,''):'';}
function repSvgs(root){var s=root.querySelectorAll('svg'),i,d,w;for(i=0;i<s.length;i++){d=document.createElement('div');d.innerHTML=repCor(s[i].outerHTML);w=d.firstChild;s[i].parentNode.replaceChild(w,s[i]);}}
function repDados(){var labs=document.querySelectorAll('#jholsom-tricalc .jh-left label'),i,l,el,val,r='',skip={'jt-sugmode':1,'jt-hpf':1,'jt-hps':1,'jt-lpf':1,'jt-lps':1};
for(i=0;i<labs.length;i++){l=labs[i];if(!l.htmlFor||skip[l.htmlFor])continue;el=document.getElementById(l.htmlFor);if(!el)continue;
var w=el.parentNode;if(w&&w.style&&w.style.display==='none')continue;
if(el.type==='checkbox')val=el.checked?'sim':'não';else if(el.tagName==='SELECT')val=el.options[el.selectedIndex]?el.options[el.selectedIndex].text:'';else val=el.value;
if(val===''||val===null)continue;r+='<tr><td>'+repEsc(repTxt(l).replace(' — opcional',''))+'</td><td class="n">'+repEsc(val)+'</td></tr>';}
function cx(on,f,s,nm){var o=$(on),ff=$(f),ss=$(s);if(!o||!ff)return '';return '<tr><td>'+nm+'</td><td class="n">'+(o.checked?repEsc(ff.value)+' Hz'+(ss&&ss.options?' · '+repEsc(ss.options[ss.selectedIndex].text):''):'desligado')+'</td></tr>';}
r+=cx('hpon','hpf','hps','Crossover HPF (passa-altas)')+cx('lpon','lpf','lps','Crossover LPF (passa-baixas)');
return r;}
function buildReport(pago){var old=document.getElementById('jholsom-report');if(old)old.parentNode.removeChild(old);
var R=document.createElement('div');R.id='jholsom-report';
if(!pago){R.innerHTML='<div class="jr-aviso">Para salvar o projeto em PDF, use o botão BAIXAR PROJETO EM PDF na calculadora do site jholsom.com.br.</div>';document.body.appendChild(R);return;}
var d=new Date(),dt=('0'+d.getDate()).slice(-2)+'/'+('0'+(d.getMonth()+1)).slice(-2)+'/'+d.getFullYear();
var res='',cards=document.querySelectorAll('#jt-results .jh-result'),i;
for(i=0;i<cards.length;i++)res+='<tr><td>'+repEsc(repTxt(cards[i].querySelector('small')))+'</td><td class="n"><b>'+repEsc(repTxt(cards[i].querySelector('strong')))+'</b></td></tr>';
var als=document.querySelectorAll('#jt-alerts div'),al='';for(i=0;i<als.length;i++)al+='<li'+(als[i].className.indexOf('jh-red')>=0?' class="jr-red"':'')+'>'+repEsc(repTxt(als[i]))+'</li>';
var pd=document.getElementById('jt-p-draw'),pk=document.getElementById('jt-p-cut'),pans=document.querySelectorAll('#jt-buildwrap .jh-panel'),p2=pans[pans.length-1];
var h='<div class="jr-head"><div class="jr-logo">JHOLSOM</div><div class="jr-tit">Projeto de caixa com duto triangular<br><small>'+dt+' · jholsom.com.br</small></div></div>';
h+='<h2>1. Dados do projeto</h2><table class="jr-t jr-2c">'+repDados()+'</table>';
h+='<h2>2. Resultados</h2><table class="jr-t jr-2c">'+res+'</table>';
if(al)h+='<h2>Observações</h2><ul class="jr-al">'+al+'</ul>';
if(pk){var tb=pk.querySelectorAll('table');
h+='<div class="jr-pb"></div><h2>3. Medidas e plano de corte</h2>';
for(i=0;i<tb.length;i++)h+='<table class="jr-t jr-cut">'+tb[i].innerHTML+'</table>';
var hints=pk.querySelectorAll('.jh-hint');if(hints[0])h+='<p class="jr-hint">'+repEsc(repTxt(hints[0]))+'</p>';}
if(pd){var ex=null,kk;for(kk=0;kk<pd.children.length;kk++){if(pd.children[kk].tagName.toLowerCase()==='svg'){ex=pd.children[kk];break;}}
if(ex)h+='<div class="jr-blk"><h3>Montagem (vista explodida)</h3><div class="jr-ex">'+ex.outerHTML+'</div><p class="jr-hint">As letras são as mesmas da lista de peças.</p></div>';}
if(pk){var pcs=pk.querySelector('.jh-pieces'),asm=pd?pd.querySelector('.jh-asm'):null;
if(pcs)h+='<h2 class="jr-keep">4. Peças desenhadas (cm)</h2><div class="jr-pieces">'+pcs.innerHTML+(asm?'<div class="jh-piece"><div class="jh-pname">Caixa montada <span>medidas por fora</span></div>'+asm.innerHTML+'</div>':'')+'</div>';}
if(p2&&p2!==pd&&p2!==pk){h+='<h2 class="jr-keep">5. Curva de resposta e excursão do cone</h2>';
var rc=p2.querySelectorAll('.jh-results .jh-result'),rr='';for(i=0;i<rc.length;i++)rr+='<tr><td>'+repEsc(repTxt(rc[i].querySelector('small')))+'</td><td class="n"><b>'+repEsc(repTxt(rc[i].querySelector('strong')))+'</b></td></tr>';
if(rr)h+='<table class="jr-t jr-2c">'+rr+'</table>';
var gs=p2.querySelectorAll('svg'),gg='';for(i=0;i<gs.length;i++){gg+='<div class="jr-graf">'+gs[i].outerHTML+'</div>';}
if(gg)h+='<div class="jr-grafs">'+gg+'</div>';
var a2=p2.querySelectorAll('.jh-alerts div'),aa='';for(i=0;i<a2.length;i++)aa+='<li'+(a2[i].className.indexOf('jh-red')>=0?' class="jr-red"':'')+'>'+repEsc(repTxt(a2[i]))+'</li>';if(aa)h+='<ul class="jr-al">'+aa+'</ul>';
var h2=p2.querySelector('.jh-hint');if(h2)h+='<p class="jr-hint">'+repEsc(repTxt(h2))+'</p>';}
var notes=document.querySelectorAll('#jholsom-tricalc > .jh-note');for(i=0;i<notes.length;i++)h+='<p class="jr-note">'+repEsc(repTxt(notes[i]))+'</p>';
R.innerHTML=h;repSvgs(R);rep2c(R);document.body.appendChild(R);}
function rep2c(R){var ts=R.querySelectorAll('table.jr-2c'),i,j,rows,h,a,b;for(i=0;i<ts.length;i++){rows=ts[i].querySelectorAll('tr');h='';for(j=0;j<rows.length;j+=2){a=rows[j].innerHTML;b=rows[j+1]?rows[j+1].innerHTML:'<td></td><td></td>';h+='<tr>'+a+b+'</tr>';}ts[i].innerHTML=h;}}
var repPago=false,repHid=[],repProj=null,PAGO_KEY='jhTriPago',PAGO_DIAS=7;
function repHide(){var ch=document.body.children,i,e;repShow();for(i=0;i<ch.length;i++){e=ch[i];if(e.id==='jholsom-report'||e.tagName==='SCRIPT'||e.tagName==='STYLE')continue;repHid.push([e,e.style.getPropertyValue('display'),e.style.getPropertyPriority('display')]);e.style.setProperty('display','none','important');}}
function repShow(){var i;for(i=0;i<repHid.length;i++){if(repHid[i][1])repHid[i][0].style.setProperty('display',repHid[i][1],repHid[i][2]);else repHid[i][0].style.removeProperty('display');}repHid=[];}
try{window.addEventListener('beforeprint',function(){buildReport(repPago&&(!repProj||snap()===repProj));repHide();});window.addEventListener('afterprint',repShow);}catch(x){}
buildReport(false);
var pgSt=qp('collection_status')||qp('status'),pgId=qp('payment_id')||qp('collection_id'),pago=pgSt==='approved'&&pgId!==''&&stGet(PDF_KEY)!==null;
if(pago){repPago=true;restore(stGet(PDF_KEY));drawFilt();calc();repProj=snap();stSet(PAGO_KEY,JSON.stringify({id:pgId,t:new Date().getTime(),p:repProj}));
var sec=document.getElementById('jholsom-tricalc');if(sec)sec.className+=' jh-pago';
pdfBox(true);
setTimeout(function(){var b=$('pdf');if(b&&b.scrollIntoView)b.scrollIntoView();},300);
setTimeout(function(){buildReport(true);repHide();window.print();setTimeout(repShow,500);},1200);}
else if((pgSt==='pending'||pgSt==='in_process')&&pgId!==''&&stGet(PDF_KEY)!==null){restore(stGet(PDF_KEY));drawFilt();calc();pdfBox(false);
var pb=$('pdf');if(pb){var w=document.createElement('div');w.className='jh-pdf-in jh-pdf-wait';
w.innerHTML='<b>Pagamento ainda não confirmado.</b> O Pix leva alguns segundos para ser aprovado. Se você já pagou, volte para a página do Mercado Pago e espere aparecer <b>Pagamento aprovado</b>: ela traz você de volta para cá com o projeto liberado. Não precisa pagar de novo.<br><button type="button" id="jt-pdfback">VOLTAR PARA A PÁGINA DO PAGAMENTO</button>';
pb.insertBefore(w,pb.firstChild);
$('pdfback').addEventListener('click',function(){if(window.history.length>1)window.history.back();else window.location.href=PDF_LINK;});
setTimeout(function(){if(w.scrollIntoView)w.scrollIntoView();},300);}}
else{pdfBox(false);
var sv=null;try{sv=JSON.parse(stGet(PAGO_KEY)||'null');}catch(x){sv=null;}
if(sv&&sv.p&&sv.t&&(new Date().getTime()-sv.t)<PAGO_DIAS*86400000){var pb2=$('pdf');if(pb2){var dd=new Date(sv.t),ds=('0'+dd.getDate()).slice(-2)+'/'+('0'+(dd.getMonth()+1)).slice(-2);
var w2=document.createElement('div');w2.className='jh-pdf-in jh-pdf-ok';
w2.innerHTML='<b>Você tem um projeto pago em '+ds+'.</b> Ele fica disponível neste aparelho por '+PAGO_DIAS+' dias depois do pagamento.<br><button type="button" id="jt-pdfsaved">ABRIR E SALVAR MEU PROJETO EM PDF</button>';
pb2.insertBefore(w2,pb2.firstChild);
$('pdfsaved').addEventListener('click',function(){repPago=true;restore(sv.p);drawFilt();calc();repProj=snap();var sc=document.getElementById('jholsom-tricalc');if(sc&&sc.className.indexOf('jh-pago')<0)sc.className+=' jh-pago';buildReport(true);repHide();window.print();setTimeout(repShow,500);});}}}
}
if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',init);}else{init();}
})();

