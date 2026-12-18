/* Jholsom - caixa-canhao.js */
(function(){var s=document.createElement("style");s.textContent="\n#jholsom-phcalc{box-sizing:border-box;display:block;width:100%;max-width:1480px;position:relative;margin:20px auto;padding:24px;background:#101923;color:#f3f7fb;border-radius:16px;font:15px Arial,sans-serif;line-height:1.5;clear:both}\n#jholsom-phcalc *{box-sizing:border-box}\n#jholsom-phcalc h2{font-size:27px;margin:0 0 8px;color:#fff}\n#jholsom-phcalc h3{font-size:18px;color:#dcefff;margin:0 0 14px}\n#jholsom-phcalc p{color:#b8c9d5;margin:0 0 16px}\n#jholsom-phcalc .jh-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;align-items:start}\n#jholsom-phcalc .jh-panel{background:#1b2936;border:1px solid #304456;border-radius:12px;padding:18px;margin:14px 0;min-width:0}\n#jholsom-phcalc label{display:block;font-weight:600;font-size:13px;color:#dbe9f3;margin-bottom:5px}\n#jholsom-phcalc input,#jholsom-phcalc select{display:block;width:100%;min-width:0;height:43px;border:1px solid #506579;border-radius:8px;background:#0c1520;color:#fff;padding:9px;font:inherit}\n#jholsom-phcalc input:focus,#jholsom-phcalc select:focus{outline:2px solid #42b8ff}\n#jholsom-phcalc .jh-check{display:flex;align-items:center;gap:8px;height:43px;margin-top:26px}\n#jholsom-phcalc .jh-check input{width:20px;height:20px;margin:0}\n#jholsom-phcalc .jh-check label{margin:0}\n#jholsom-phcalc .jh-hint{font-size:12px;color:#aebfcd;margin-top:8px}\n#jholsom-phcalc button{border:0;background:#087fd4;color:#fff;font-weight:bold;border-radius:9px;padding:13px 22px;cursor:pointer;font-size:16px}\n#jholsom-phcalc button:hover{background:#0a97ef}\n#jholsom-phcalc .jh-results{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin-top:15px}\n#jholsom-phcalc .jh-result{min-width:0;padding:16px;background:#102a25;border:1px solid #236d52;border-radius:10px}\n#jholsom-phcalc .jh-result small{display:block;color:#b5d8c9;font-size:12px}\n#jholsom-phcalc .jh-result strong{display:block;color:#62f0a0;font-size:24px;margin-top:6px;overflow-wrap:anywhere}\n#jholsom-phcalc .jh-result.jh-warn{background:#2c2610;border-color:#8a7322}\n#jholsom-phcalc .jh-result.jh-warn small{color:#e6d59a}\n#jholsom-phcalc .jh-result.jh-warn strong{color:#ffd54a}\n#jholsom-phcalc .jh-result.jh-bad{background:#2e1414;border-color:#8b2c2c}\n#jholsom-phcalc .jh-result.jh-bad small{color:#f0b9b9}\n#jholsom-phcalc .jh-result.jh-bad strong{color:#ff7b7b}\n#jholsom-phcalc .jh-alerts div{margin-top:10px;padding:10px 14px;border-radius:8px;background:#2c2610;border:1px solid #8a7322;color:#ffe9a6;font-size:14px}\n#jholsom-phcalc .jh-alerts div.jh-red{background:#2e1414;border-color:#8b2c2c;color:#ffc4c4}\n#jholsom-phcalc .jh-build{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:16px}\n#jholsom-phcalc table{width:100%;border-collapse:collapse;font-size:14px}\n#jholsom-phcalc th,#jholsom-phcalc td{text-align:left;padding:7px 8px;border-bottom:1px solid #304456}\n#jholsom-phcalc th{color:#9fd3ff;font-size:12px;text-transform:uppercase}\n#jholsom-phcalc td.n,#jholsom-phcalc th.n{text-align:right;white-space:nowrap}\n#jholsom-phcalc svg{width:100%;height:auto;max-height:260px;display:block}\n#jholsom-phcalc .jh-pieces{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;align-items:start}\n#jholsom-phcalc .jh-piece{background:#0c1520;border:1px solid #304456;border-radius:10px;padding:10px}\n#jholsom-phcalc .jh-pname{font-weight:700;font-size:13px;color:#dbe9f3;margin-bottom:4px}\n#jholsom-phcalc .jh-let{display:inline-block;min-width:20px;height:20px;line-height:20px;text-align:center;border-radius:50%;background:#087fd4;color:#fff;font-size:12px;margin-right:4px}\n#jholsom-phcalc .jh-pname span{color:#62f0a0;margin-left:4px}\n#jholsom-phcalc .jh-dsp{background:#05090d;border:1px solid #2a3a48;border-radius:12px;padding:12px}\n#jholsom-phcalc .jh-dsp-screen{background:#0a1a14;border:1px solid #1d4a37;border-radius:8px;margin-bottom:12px;overflow:hidden}\n#jholsom-phcalc .jh-dsp-screen svg{max-height:none}\n#jholsom-phcalc .jh-dsp-row{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}\n#jholsom-phcalc .jh-ch{background:#121c26;border:1px solid #304456;border-radius:10px;padding:10px;min-width:0}\n#jholsom-phcalc .jh-ch-head{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px}\n#jholsom-phcalc .jh-ch-head span{font:bold 20px Arial,sans-serif;color:#fff;letter-spacing:.02em}\n#jholsom-phcalc .jh-ch-head small{flex:1 1 120px;color:#aebfcd;font-size:12px;min-width:0}\n#jholsom-phcalc .jh-on{display:flex;align-items:center;margin:0;cursor:pointer}\n#jholsom-phcalc .jh-on input{position:absolute;opacity:0;width:1px;height:1px}\n#jholsom-phcalc .jh-on b{display:inline-block;padding:6px 14px;border-radius:6px;background:#2a3a48;color:#7d8e9c;font-size:13px;border:1px solid #3d5163}\n#jholsom-phcalc .jh-on input:checked+b{background:#1d6b4a;color:#c9ffe2;border-color:#62f0a0;box-shadow:0 0 8px rgba(98,240,160,.35)}\n#jholsom-phcalc .jh-on input:focus-visible+b{outline:2px solid #42b8ff}\n#jholsom-phcalc .jh-ch-body{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}\n@media(max-width:480px){#jholsom-phcalc .jh-dsp-row{grid-template-columns:minmax(0,1fr)}}\n#jholsom-phcalc td small{color:#9fd3ff;font-size:12px}\n#jholsom-phcalc .jh-note{font-size:13px;color:#b9cbd8;margin-top:14px}\n#jholsom-phcalc .jh-error{color:#ffb2aa;font-weight:bold;margin-top:12px}\n#jholsom-phcalc .jh-layout{display:grid;grid-template-columns:minmax(0,1fr);gap:0 20px}\n@media(min-width:1150px){#jholsom-phcalc .jh-layout{grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);align-items:start}#jholsom-phcalc .jh-left .jh-grid,#jholsom-phcalc .jh-right .jh-results{grid-template-columns:repeat(2,minmax(0,1fr))}#jholsom-phcalc .jh-right .jh-build{grid-template-columns:minmax(0,1fr)}#jholsom-phcalc .jh-right .jh-results{margin-top:14px}}\n@media(max-width:1050px){#jholsom-phcalc .jh-grid,#jholsom-phcalc .jh-results{grid-template-columns:repeat(3,minmax(0,1fr))}#jholsom-phcalc .jh-build{grid-template-columns:minmax(0,1fr)}}\n@media(max-width:750px){#jholsom-phcalc .jh-grid,#jholsom-phcalc .jh-results{grid-template-columns:repeat(2,minmax(0,1fr))}}\n@media(max-width:480px){#jholsom-phcalc .jh-pieces{grid-template-columns:minmax(0,1fr)}#jholsom-phcalc{padding:12px;border-radius:10px}#jholsom-phcalc .jh-panel{padding:12px}#jholsom-phcalc h2{font-size:22px}#jholsom-phcalc .jh-grid,#jholsom-phcalc .jh-results{grid-template-columns:minmax(0,1fr)}#jholsom-phcalc .jh-check{margin-top:0}}\n";(document.head||document.documentElement).appendChild(s);})();

(function(){
function init(){
if(document.getElementById('jholsom-phcalc'))return;
var MARK='jholsom-planar-horn';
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

host.innerHTML='<section id="jholsom-phcalc">'+
'<h2>CALCULADORA DE CAIXAS | PLANAR HORN (CANHÃO) | JHOLSOM</h2>'+
'<p>Caixa invertida com canhão (Planar Horn): falante virado para dentro, canhão na frente e 4 dutos triangulares por falante, um em cada canto. Calcula o duto, a sintonia do canhão, as medidas da caixa, o travamento e o plano de corte.</p>'+
'<div id="jp-example" style="margin:0 0 6px;padding:10px 14px;border-radius:8px;background:#102a25;border:1px solid #236d52;color:#b5f5d0;font-size:14px"><b>Exemplo já preenchido:</b> 1 falante JBL Vulcano 18SWV3.8 (1900 W), 77 litros, sintonia de 49 Hz, canhão de 34,3 cm (toca em 250 Hz) e cateto do duto sugerido pela calculadora. Para o seu projeto, troque os dados pelos do seu falante e clique em Calcular caixa.</div>'+
'<div class="jh-layout"><div class="jh-left">'+
'<div class="jh-panel"><h3>1. Alto-falantes</h3><div class="jh-grid">'+
field('size','Diâmetro nominal (polegadas)',18,'1','30','1')+
field('power','Potência de cada falante (W RMS)',1900,'1','20000','1')+
field('qty','Quantidade de falantes',1,'1','4','1')+
field('spdisp','Deslocamento do falante (litros) — não precisa preencher',"",'0','100','0.1')+
field('xmax','Xmax (mm)',11,'1','80','0.1')+
field('sd','Sd (cm²) — opcional',1186,'10','5000','1')+
field('fs','Fs (Hz) — opcional',47.4,'1','200','0.1')+
field('qts','Qts — opcional',0.5,'0.01','5','0.001')+
field('vas','Vas (litros) — opcional',101.14,'0.01','1000','0.1')+
field('qes','Qes — opcional',0.544,'0.01','5','0.001')+
'</div><div class="jh-hint">Sd e Xmax estão no manual do falante. Sem Sd, a calculadora estima pela polegada. Fs, Qts e Vas servem para a sugestão automática de caixa, na parte 2.</div></div>'+
'<div class="jh-panel"><h3>2. Caixa e sintonia</h3>'+
'<div class="jh-grid">'+
select('sugmode','Não sabe o volume e a sintonia?',[['params','Sugerir pelos parâmetros (Fs, Qts, Vas)'],['size','Sugerir pelo tamanho do falante']],'params')+
select('style','Estilo do som',[['spl','Grave forte (pressão)'],['sq','Som de qualidade (SQ)']],'spl')+
'<div><label>&nbsp;</label><button id="jp-suggest" type="button" style="width:100%;height:43px;padding:0 12px;font-size:14px;background:#1d6b4a">SUGERIR VOLUME E SINTONIA</button></div>'+
'</div><div id="jp-sugmsg" class="jh-hint"></div>'+
'<div class="jh-grid" style="margin-top:14px">'+
field('net','Volume líquido desejado (litros, total)',77,'1','2000','0.1')+
field('fb','Sintonia desejada Fb (Hz)',49,'10','200','0.1')+
select('trav','Travamento interno',[['auto','Automático (pelo tamanho do falante)'],['h','1 travessa horizontal'],['x','Cruz (horizontal + vertical)'],['none','Sem travamento']],'auto')+
field('brace','Outros reforços extras (litros)',0,'0','200','0.1')+
field('other','Outros deslocamentos internos (litros)',0,'0','200','0.1')+
'</div><div class="jh-hint">O volume é o da câmara de trás (atrás do falante); com mais de um falante, é o total das câmaras. Como o falante vai invertido, o ímã fica no canhão e o falante não tira volume da câmara: por isso o deslocamento não precisa ser preenchido. Travamento automático: até 12" leva uma travessa horizontal; 15" e 18" levam uma cruz (barra horizontal e vertical inteiras, cruzadas no meio). O volume das travessas já é descontado.</div></div>'+
'<div class="jh-panel"><h3>3. Dutos triangulares e canhão</h3><div class="jh-grid">'+
field('clen','Tamanho do canhão (cm)',34.3,'5','200','0.1')+
field('cat','Cateto do duto (cm) — em branco: a calculadora sugere',"",'2','40','0.1')+
'</div><div class="jh-hint">4 dutos por falante, um em cada canto da frente, em prateleira: uma tábua fecha o canto a 45°, e a tampa, o fundo e a lateral (ou a divisória) fazem as outras paredes. Cateto: os dois lados iguais do triângulo, medidos por dentro, encostados no tampo (ou fundo) e na lateral. Deixe em branco que a calculadora sugere um cateto que não deixa o duto assoprar. Canhão: o espaço na frente do falante, da boca da caixa até a madeira do falante. Coloque o tamanho que cabe no carro (menor para porta-malas pequeno, maior para quem tira o banco) e a calculadora mostra em quantos Hz ele toca: canhão maior toca mais grave.</div></div>'+
'<div class="jh-panel"><h3>4. Madeira e medidas</h3><div class="jh-grid">'+
field('wood','Espessura da madeira (mm)',15,'3','60','1')+
'<div class="jh-check"><input id="jp-double" type="checkbox"><label for="jp-double">Frente dupla</label></div>'+
field('wext','Largura externa (cm)',"",'10','400','0.1')+
field('hext','Altura externa (cm)',"",'10','300','0.1')+
'</div><div class="jh-hint">Deixe largura e altura em branco para a calculadora escolher (câmara quadrada do tamanho do falante), ou preencha as duas e ela acha a profundidade. Com 2 falantes ou mais, cada um fica na sua câmara e com o seu canhão, separados por divisória.</div></div>'+
'<div class="jh-panel"><h3>5. Crossover (igual processador de áudio)</h3>'+
'<div class="jh-dsp">'+
'<div class="jh-dsp-screen"><svg id="jp-fscreen" viewBox="0 0 600 120" xmlns="http://www.w3.org/2000/svg"></svg></div>'+
'<div class="jh-dsp-row">'+
'<div class="jh-ch"><div class="jh-ch-head"><span>HPF</span><small>passa-alta · corte de baixo (subsônico)</small><label class="jh-on"><input id="jp-hpon" type="checkbox"><b>ON</b></label></div>'+
'<div class="jh-ch-body">'+field('hpf','Frequência (Hz)',30,'5','500','1')+select('hps','Inclinação',[['6','6 dB/oit'],['12','12 dB/oit'],['18','18 dB/oit'],['24','24 dB/oit'],['36','36 dB/oit'],['48','48 dB/oit']],'24')+'</div></div>'+
'<div class="jh-ch"><div class="jh-ch-head"><span>LPF</span><small>passa-baixa · corte de cima</small><label class="jh-on"><input id="jp-lpon" type="checkbox"><b>ON</b></label></div>'+
'<div class="jh-ch-body">'+field('lpf','Frequência (Hz)',80,'20','500','1')+select('lps','Inclinação',[['6','6 dB/oit'],['12','12 dB/oit'],['18','18 dB/oit'],['24','24 dB/oit'],['36','36 dB/oit'],['48','48 dB/oit']],'24')+'</div></div>'+
'</div></div>'+
'<div class="jh-hint">O grave toca entre o HPF e o LPF. Comece com o HPF um pouco abaixo da sintonia da caixa e o LPF entre 70 e 100 Hz. Os gráficos da parte 7 mudam na hora; a linha cinza é o resultado sem filtro.</div></div>'+
'<button id="jp-calculate" type="button">CALCULAR CAIXA</button>'+
'<div id="jp-message" role="status"></div>'+
'</div><div class="jh-right">'+
'<div class="jh-results" id="jp-results"></div>'+
'<div class="jh-alerts" id="jp-alerts"></div>'+
'<div id="jp-buildwrap"></div>'+
'</div></div>'+
'<div class="jh-note">Comprimento do duto pelo método de Helmholtz (som a 340 m/s). Os 4 dutos de cada câmara são calculados juntos, pela área total e pelo raio equivalente (correção de 1,38 × raio), igual ao ELISA. O duto começa na boca da caixa, atravessa o canhão e termina na câmara de trás. Sintonia do canhão por um quarto de onda: frequência = 343 ÷ (4 × tamanho do canhão), igual ao ELISA. Os gráficos mostram a parte dutada; o canhão reforça a faixa perto da frequência dele. Com mais de um falante, cada câmara tem a sua parte do volume e os seus 4 dutos. Velocidade do ar estimada no pior caso: falante na excursão máxima (Xmax) perto da sintonia. Até 5% da velocidade do som (≈17 m/s) é tranquilo; acima de 8% (≈27 m/s) o duto tende a assoprar. O volume das tábuas dos dutos (só a parte dentro da câmara de trás), da divisória e das travessas já é descontado. Os valores são aproximados: confira antes de cortar.</div>'+
'</section>';

function field(id,label,value,min,max,step){
return '<div id="jp-w-'+id+'"><label for="jp-'+id+'">'+label+'</label><input id="jp-'+id+'" type="number" inputmode="decimal" value="'+value+'" min="'+min+'" max="'+max+'" step="'+step+'"></div>';
}
function select(id,label,opts,selected){
var h='<div><label for="jp-'+id+'">'+label+'</label><select id="jp-'+id+'">',i;
for(i=0;i<opts.length;i++)h+='<option value="'+opts[i][0]+'"'+(opts[i][0]===selected?' selected':'')+'>'+opts[i][1]+'</option>';
return h+'</select></div>';
}
function $(id){return document.getElementById('jp-'+id);}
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
var req=['size','power','qty','xmax','net','fb','brace','other','clen','wood'],v={},i;
for(i=0;i<req.length;i++){v[req[i]]=check(req[i]);if(v[req[i]]===null)return;}
if(v.qty%1){fail('A quantidade de falantes precisa ser inteira.');return;}
v.sd=0;
if($('sd').value.trim()!==''){v.sd=check('sd');if(v.sd===null)return;}
var dbl=$('double').checked,n=v.qty,t=v.wood/10,fronts=dbl?2:1,ft=fronts*t,c=v.cat,S2=Math.SQRT2;
var wB=$('wext').value.trim()==='',hB=$('hext').value.trim()==='';
if(wB!==hB){fail('Preencha a largura e a altura externas, ou deixe as duas em branco para a calculadora escolher.');return;}
var fixed=!wB;
if(fixed){v.wext=check('wext');if(v.wext===null)return;v.hext=check('hext');if(v.hext===null)return;}
var Lc=v.clen,cf=34300/(4*Lc);
v.spdisp=0;
var catAuto=$('cat').value.trim()==='';
if(catAuto){var sd0=(v.sd>0?v.sd:Math.PI*Math.pow(0.41*v.size*2.54,2))/10000,vv0=2*Math.PI*v.fb*sd0*(v.xmax/1000);c=Math.max(5,Math.ceil(Math.sqrt(vv0/15*10000/2)*2)/2);}
else{c=check('cat');if(c===null)return;}
v.cat=c;

/* Duto: 4 triangulares por câmara, calculados juntos (área total e raio equivalente), igual ao ELISA */
var Ac=4*c*c/2/10000,radius=Math.sqrt(Ac/Math.PI),w=2*Math.PI*v.fb,Vc=v.net/n/1000;
var effLen=Ac*Math.pow(340/w,2)/Vc;
var len=effLen-1.377*radius,Lcm=len*100;
if(len<=0){fail('Esta combinação exige comprimento de duto zero ou negativo. Diminua o cateto do duto, ou aumente o volume ou a sintonia.');return;}
var k=c+t*S2,hyp=c*S2,Zb=k*S2;
var Lr=Lcm-Lc-ft,boca=true,z0=0,Lb=Math.max(Lcm,Lc+ft),falta=Lc+ft-Lcm,rente=falta>=0&&falta<=1,longo=falta>1;
if(Lr<0.01)Lr=0.01;
var FbReal=(340/(2*Math.PI))*Math.sqrt(Ac/(Vc*(Lb/100+1.377*radius)));


var ductC=4*(k*k/2)*Lr/1000;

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
var grossC=v.net/n+(v.brace+v.other)/n+ductC+brC;
var Di=grossC*1000/(A*Hi);
var C=Lc+ft+Di,We=n*A+(n+1)*t,He=Hi+2*t,De=C+t;
var gross=grossC*n,portVol=ductC*n,brVol=brC*n,spkVol=0;
var cArea=boca?A*Hi-4*k*k/2:A*Hi;
v.n=n;v.A=A;v.Hi=Hi;v.Di=Di;v.k=k;v.c=c;v.t=t;v.ft=ft;v.C=C;v.L=Lb;v.Lac=Lcm;v.Lc=Lc;v.z0=z0;v.boca=boca;v.Zb=Zb;v.trav={m:tm,bw:bw};

/* Cards */
$('message').innerHTML='';
$('results').innerHTML=
card('Comprimento físico de CADA duto',fmt(Lcm,1)+' cm')+
card('Canhão: sintonia','toca em '+fmt(cf,0)+' Hz')+
card('Canhão: tamanho (boca até a madeira do falante)',fmt(Lc,1)+' cm')+
card('Dutos triangulares','4 por falante, '+(4*n)+' no total')+
card('Cateto do duto'+(catAuto?' (sugerido)':''),fmt(c,1)+' cm')+
card('Tábua do duto (comprimento × largura)',fmt(Lb,1)+' × '+fmt(Zb,1)+' cm')+

card('Velocidade do ar no duto',fmt(vel,1)+' m/s ('+fmt(pct,1)+'%)',velCls)+
card('Volume dos dutos dentro da câmara',fmt(portVol,2)+' L')+
(tm!=='none'?card('Travamento ('+(tm==='x'?'cruz':'1 travessa')+')',fmt(brVol,2)+' L descontados'):'')+
card('Volume bruto da câmara de trás',fmt(gross,1)+' L')+
card('Medidas externas (L × A × P)',fmt(We,1)+' × '+fmt(He,1)+' × '+fmt(De,1)+' cm')+
card('Área dos 4 dutos de cada câmara',fmt(Ac*10000,1)+' cm²')+
card('Boca do canhão (cada falante)',fmt(cArea,0)+' cm²')+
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
if(Lr+c>Di)al.push(['jh-red','O duto passa '+fmt(Lr,1)+' cm da madeira do falante, e a câmara de trás tem só '+fmt(Di,1)+' cm de fundo: não sobra a folga do tamanho do cateto até a traseira. Diminua o cateto, aumente o volume ou use uma caixa mais funda.']);
if(longo)al.push(['jh-red','Na caixa canhão o duto vai da boca até passar a madeira do falante, então ele tem no mínimo '+fmt(Lc+ft,1)+' cm (canhão + madeira). Para '+fmt(v.fb,0)+' Hz o duto precisaria só de '+fmt(Lcm,1)+' cm: com a tábua de '+fmt(Lb,1)+' cm a caixa vai tocar em uns '+fmt(FbReal,0)+' Hz. Para chegar nos '+fmt(v.fb,0)+' Hz: diminua o canhão, aumente o cateto do duto ou diminua o volume.']);
if(rente)al.push(['','O duto ('+fmt(Lcm,1)+' cm) ficou rente com o canhão mais a madeira do falante ('+fmt(Lc+ft,1)+' cm). Na prática dá certo: a tábua do duto sai com '+fmt(Lb,1)+' cm, da boca até passar a madeira do falante.']);
else if(!longo&&Lr<3)al.push(['','O duto passa só '+fmt(Lr,1)+' cm da madeira do falante. Funciona, mas confira na montagem: a tábua do duto precisa atravessar a madeira do falante.']);
if(cf<80)al.push(['','O canhão está tocando bem grave ('+fmt(cf,0)+' Hz), perto da faixa do grave da caixa. Confira se é isso mesmo que você quer.']);
al.push(['','Canhão de '+fmt(Lc,1)+' cm tocando em '+fmt(cf,0)+' Hz'+(n>1?', um para cada falante':'')+'. Canhão maior toca mais grave; menor, mais agudo. Para caber em porta-malas pequeno, preencha o tamanho do canhão na parte 3 e veja a frequência.']);
var rIn=Math.min(A/2,Hi/2,(A/2+Hi/2-k)/S2);
if(cone/2>rIn)al.push(['jh-red','O falante de '+v.size+'" ('+fmt(cone,1)+' cm) não cabe na frente entre os dutos: sobra um círculo de uns '+fmt(2*rIn,1)+' cm. Aumente a largura e a altura ou diminua o cateto.']);
if(tm!=='none')al.push(['','Travamento: '+(tm==='x'?'cruz no meio da profundidade, uma barra vertical de '+fmt(Hi,1)+' cm e uma horizontal de '+fmt(hLen,1)+' cm, cruzadas no meio com encaixe a meia-madeira':'uma travessa horizontal de '+fmt(hLen,1)+' cm no meio da profundidade')+(n>1?', em cada câmara':'')+', com barras de '+bw+' cm × '+fmt(t*10,0)+' mm. Confira se o ímã do falante não encosta nela.']);
if(n>1)al.push(['','Câmaras separadas: '+(n-1)+' divisória'+(n>2?'s':'')+' da boca até a traseira. Cada câmara tem '+fmt(v.net/n,1)+' L líquidos, um falante, o seu canhão e 4 dutos, um em cada canto.']);
var ah='';for(i=0;i<al.length;i++)ah+='<div class="'+al[i][0]+'">'+al[i][1]+'</div>';
$('alerts').innerHTML=ah;

/* Plano de corte */
var P=[];
P.push({n:'Madeira do falante (cantos cortados)'+(dbl?' (dupla)':''),q:n*fronts,w:A,h:Hi,oct:1,front:1,k:'F',dw:'largura',dh:'altura'});
P.push({n:'Tampo e fundo',q:2,w:We,h:C,k:'T',dw:'largura',dh:'profundidade'});
P.push({n:'Laterais',q:2,w:C,h:Hi,k:'S',dw:'profundidade',dh:'altura'});
if(n>1)P.push({n:'Divisória (separa as câmaras)',q:n-1,w:C,h:Hi,k:'CT',dw:'profundidade',dh:'altura'});
P.push({n:'Traseira',q:1,w:We,h:He,k:'K',dw:'largura',dh:'altura'});
P.push({n:'Tábua do duto (bordas a 45°)',q:4*n,w:Lb,h:Zb,k:'D',dw:'comprimento',dh:'largura'});
if(tm!=='none'){P.push({n:'Travessa horizontal ('+bw+' cm de largura)',q:nH*n,w:hLen,h:bw,k:'TH',dw:'comprimento',dh:'largura'});if(nV)P.push({n:'Travessa vertical ('+bw+' cm de largura)',q:nV*n,w:Hi,h:bw,k:'TV',dw:'comprimento',dh:'largura'});}
var tb='',area=0,dr='';
for(i=0;i<P.length;i++){
var pc=P[i],med=fmt(pc.w,1)+' × '+fmt(pc.h,1)+' cm'+(pc.oct?'<br><small>cantos: corte de '+fmt(k,1)+' cm em cada lado</small>':'');
area+=pc.q*pc.w*pc.h/10000;
var L=String.fromCharCode(65+i);pc.L=L;
tb+='<tr><td><b class="jh-let">'+L+'</b> '+pc.n+'</td><td class="n">'+pc.q+'×</td><td class="n">'+med+'</td></tr>';
dr+='<div class="jh-piece"><div class="jh-pname"><b class="jh-let">'+L+'</b> '+pc.n+' <span>'+pc.q+'×</span></div>'+pieceSvg(pc,v)+'</div>';
}
$('buildwrap').innerHTML='<div class="jh-panel"><h3>6. Medidas e plano de corte</h3>'+
'<table><tr><th>Medida</th><th class="n">Externa</th><th class="n">Interna</th></tr>'+
'<tr><td>Largura'+(n>1?' (cada câmara por dentro)':'')+'</td><td class="n">'+fmt(We,1)+' cm</td><td class="n">'+fmt(A,1)+' cm</td></tr>'+
'<tr><td>Altura</td><td class="n">'+fmt(He,1)+' cm</td><td class="n">'+fmt(Hi,1)+' cm</td></tr>'+
'<tr><td>Profundidade total / câmara de trás</td><td class="n">'+fmt(De,1)+' cm</td><td class="n">'+fmt(Di,1)+' cm</td></tr>'+
'<tr><td>Canhão (boca até a madeira do falante)</td><td class="n">'+fmt(Lc,1)+' cm</td><td class="n">'+fmt(cf,0)+' Hz</td></tr>'+
'<tr><td>Duto: cateto / hipotenusa</td><td class="n">'+fmt(c,1)+' cm</td><td class="n">'+fmt(hyp,1)+' cm</td></tr>'+
'</table><br><table><tr><th>Peça (MDF '+v.wood+' mm)</th><th class="n">Qtde</th><th class="n">Medida</th></tr>'+tb+
'<tr><td><b>Total de chapa</b></td><td></td><td class="n"><b>'+fmt(area,2)+' m²</b></td></tr></table>'+
'<div class="jh-hint">Ordem de montagem: tampo e fundo vão inteiros, na largura toda da caixa. As laterais'+(n>1?' e a divisória':'')+' encaixam entre o tampo e o fundo, e a traseira inteira fecha por trás. A frente da caixa fica aberta: é a boca do canhão. A madeira do falante (com os 4 cantos cortados a 45°, '+fmt(k,1)+' cm em cada lado do canto, '+fmt(Zb,1)+' cm na diagonal) vai embutida a '+fmt(Lc,1)+' cm da boca, com o falante invertido, o ímã virado para o canhão. '+(boca?'As tábuas dos dutos ('+fmt(Lcm,1)+' × '+fmt(Zb,1)+' cm, bordas chanfradas a 45°) começam na boca, passam pelos cortes da madeira do falante e terminam '+fmt(Lr,1)+' cm atrás dela;':'As tábuas dos dutos ('+fmt(Lcm,1)+' × '+fmt(Zb,1)+' cm, bordas chanfradas a 45°) começam rente à frente da madeira do falante, nos cortes dos cantos, e entram '+fmt(Lr,1)+' cm na câmara de trás;')+' o triângulo que sobra em cada canto é o duto ('+fmt(c,1)+' cm de cateto). Peças da mesma linha saem idênticas: dá para cortar juntas. Acrescente a perda de serra e confira o furo do falante no manual.</div>'+
'<h3 style="margin-top:18px">Montagem (vista explodida)</h3>'+explodedSvg(We,He,De,C,P,v)+
'<div class="jh-hint">As letras são as mesmas da lista de peças.</div>'+
'<h3 style="margin-top:18px">Peças desenhadas (cm)</h3><div class="jh-pieces">'+dr+'<div class="jh-piece"><div class="jh-pname">Caixa montada <span>medidas por fora</span></div>'+assembledSvg(We,He,De,v)+'</div></div>'+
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
for(ch=1;ch<n;ch++){var xd=ch*(A+t);pcs.push({g:box(xd,xd+t,t,He-t,0,C),o:[0,e*0.55,0],L:Lk.CT});}
pcs.push({g:box(0,We,0,He,C,De),o:[0,0,e*1.1],L:Lk.K});
for(ch=0;ch<n;ch++){
var x0=t+ch*(A+t),y0=t,op=octPts(x0,y0,A,Hi,k),b=[];
for(j=0;j<8;j++)b.push([op[j][0],op[j][1],0]);
for(j=0;j<8;j++)b[j][2]=v.Lc;
pcs.push({g:{base:b,T:[0,0,v.ft]},o:[0,0,-e*0.25],L:Lk.F,front:1,cx:x0+A/2,cy:y0+Hi/2,lx:x0+A*0.06,ly:y0+Hi*0.5});
var cr=[[x0,y0,1,1],[x0+A,y0,-1,1],[x0+A,y0+Hi,-1,-1],[x0,y0+Hi,1,-1]];
for(j=0;j<4;j++){var X=cr[j][0],Y=cr[j][1],sx=cr[j][2],sy=cr[j][3];
pcs.push({g:{base:[[X+sx*c,Y,v.z0],[X+sx*k,Y,v.z0],[X,Y+sy*k,v.z0],[X,Y+sy*c,v.z0]],T:[0,0,v.L]},o:[0,0,-e*0.45],L:(ch===0&&j===2)?Lk.D:'',dl:[X+sx*k*0.5,Y+sy*k*0.5]});}
if(v.trav.m!=='none'){var bw=v.trav.bw,zc=v.Lc+ft+v.Di/2,bz0=zc-bw/2,bz1=zc+bw/2,yc=He/2,a=x0,bb=x0+A,mm=(a+bb)/2;
if(v.trav.m==='x'){pcs.push({g:box(mm-t/2,mm+t/2,t,He-t,bz0,bz1),o:[0,0,0],L:Lk.TV,dl:[mm,He-t-3]});pcs.push({g:box(a,bb,yc-t/2,yc+t/2,bz0,bz1),o:[0,0,0],L:Lk.TH,dl:[bb-3,yc]});}
else pcs.push({g:box(a,bb,yc-t/2,yc+t/2,bz0,bz1),o:[0,0,0],L:Lk.TH,dl:[bb-3,yc]});}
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
var lp=pc.dl?pr([pc.dl[0]+e*0.25,pc.dl[1]+e*0.25,pc.g.base[0][2]+pc.o[2]]):pc.front?pr([pc.lx,pc.ly,pc.g.base[0][2]+pc.o[2]]):pr(add(cc,[pc.o[0]*0.75,pc.o[1]*0.75,pc.o[2]*0.75]));pc.lp=lp;
if(lp[0]-e*0.2<minx)minx=lp[0]-e*0.2;if(lp[0]+e*0.2>maxx)maxx=lp[0]+e*0.2;if(lp[1]-e*0.2<miny)miny=lp[1]-e*0.2;if(lp[1]+e*0.2>maxy)maxy=lp[1]+e*0.2;
}
pcs.sort(function(a,b){return b.key-a.key;});
var pad=Math.max(maxx-minx,maxy-miny)*0.04,W=maxx-minx+pad*2,H=maxy-miny+pad*2,sw=Math.max(W,H)/400,fs=Math.max(W,H)/30;
var g='<svg viewBox="'+(minx-pad)+' '+(miny-pad)+' '+W+' '+H+'" style="max-height:420px;margin:6px 0" xmlns="http://www.w3.org/2000/svg">',lab='',seen={};
for(i=0;i<pcs.length;i++){
for(j=0;j<pcs[i].vis.length;j++){
var fv=pcs[i].vis[j],d='';
for(var m2=0;m2<fv.pts.length;m2++)d+=(m2?' ':'')+fv.pts[m2][0].toFixed(2)+','+fv.pts[m2][1].toFixed(2);
g+='<polygon points="'+d+'" fill="'+fv.sh+'" stroke="#9fd3ff" stroke-width="'+sw+'" stroke-linejoin="round"/>';
}
if(pcs[i].front){var c0=pr([pcs[i].cx,pcs[i].cy,pcs[i].g.base[0][2]+pcs[i].o[2]]);g+='<circle cx="'+c0[0]+'" cy="'+c0[1]+'" r="'+v.size*2.54*0.46+'" fill="#0c1520" stroke="#42b8ff" stroke-width="'+sw*1.5+'"/>';}
var key=(pcs[i].L===Lk.D||pcs[i].L===Lk.TH||pcs[i].L===Lk.TV||pcs[i].L===Lk.F)?pcs[i].L:pcs[i].L+'@'+Math.round(pcs[i].lp[0]/(fs*2))+'_'+Math.round(pcs[i].lp[1]/(fs*2));
if(!seen[key]&&pcs[i].L){seen[key]=1;var cx=pcs[i].lp[0],cy=pcs[i].lp[1];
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
g+='<polygon points="'+s+'" fill="#24384a" stroke="#9fd3ff" stroke-width="'+sw+'" stroke-dasharray="'+sw*3+' '+sw*2+'"/>';
var cx=X0+x0+A/2,cy=Y0+sgn*(y0+Hi/2);
g+='<circle cx="'+cx+'" cy="'+cy+'" r="'+d/2+'" fill="#0c1520" stroke="#42b8ff" stroke-width="'+sw*1.5+'"/>';
if(fancy)g+='<circle cx="'+cx+'" cy="'+cy+'" r="'+d*0.36+'" fill="#16222d" stroke="#2c4152" stroke-width="'+sw+'"/><circle cx="'+cx+'" cy="'+cy+'" r="'+d*0.13+'" fill="#304456"/>';
}
return g;
}

function hornFront(v,pr,sw,fs){
var t=v.t,A=v.A,Hi=v.Hi,k=v.k,c=v.c,g='',ch,j,sc=0.78,d=v.size*2.54*0.92*sc;
function Q(x,y){var q=pr([x,y,0]);return q[0].toFixed(2)+','+q[1].toFixed(2);}
function pol(pts,fill,st,w){var s='';for(var i=0;i<pts.length;i++)s+=(i?' ':'')+Q(pts[i][0],pts[i][1]);return '<polygon points="'+s+'" fill="'+fill+'" stroke="'+(st||'none')+'" stroke-width="'+(w||sw)+'" stroke-linejoin="round"/>';}
for(ch=0;ch<v.n;ch++){
var x0=t+ch*(A+t),y0=t,cx=x0+A/2,cy=y0+Hi/2;
var In=function(p){return [cx+(p[0]-cx)*sc,cy+(p[1]-cy)*sc];};
var o=[[x0,y0],[x0+A,y0],[x0+A,y0+Hi],[x0,y0+Hi]],r=[];for(j=0;j<4;j++)r.push(In(o[j]));
g+=pol(o,'#05080a','#9fd3ff',sw);
g+=pol([o[3],o[2],r[2],r[3]],'#5d7488');
g+=pol([o[0],o[1],r[1],r[0]],'#2a3b4b');
g+=pol([o[0],o[3],r[3],r[0]],'#1b2936');
g+=pol([o[1],o[2],r[2],r[1]],'#22323f');
var op=octPts(x0,y0,A,Hi,k),oi=[];for(j=0;j<8;j++)oi.push(In(op[j]));
g+=pol(r,'#0d151d');
g+=pol(oi,'#24384a','#9fd3ff',sw);
var cc=pr([cx,cy,0]);
g+='<circle cx="'+cc[0]+'" cy="'+cc[1]+'" r="'+d/2+'" fill="#4a5f72" stroke="#9fd3ff" stroke-width="'+sw*1.2+'"/>';
g+='<circle cx="'+cc[0]+'" cy="'+cc[1]+'" r="'+d*0.42+'" fill="#2c3d4d" stroke="#7d93a6" stroke-width="'+sw+'"/>';
g+='<circle cx="'+cc[0]+'" cy="'+cc[1]+'" r="'+d*0.27+'" fill="#3a4d5e" stroke="#9fd3ff" stroke-width="'+sw+'"/>';
g+='<circle cx="'+cc[0]+'" cy="'+cc[1]+'" r="'+d*0.16+'" fill="#526575" stroke="#9fd3ff" stroke-width="'+sw*0.7+'"/>';
g+='<circle cx="'+cc[0]+'" cy="'+cc[1]+'" r="'+d*0.06+'" fill="#05080a"/>';
var cr=[[x0,y0,1,1],[x0+A,y0,-1,1],[x0+A,y0+Hi,-1,-1],[x0,y0+Hi,1,-1]];
for(j=0;j<4;j++){var X=cr[j][0],Y=cr[j][1],sx=cr[j][2],sy=cr[j][3];
var a1=[X+sx*k,Y],a2=[X,Y+sy*k];
g+=pol([a1,In(a1),In(a2),a2],'#46627a','#9fd3ff',sw*0.6);
g+=pol([[X+sx*c,Y],a1,a2,[X,Y+sy*c]],'#62f0a0','#62f0a0',sw*0.5);
g+=pol([[X,Y],[X+sx*c,Y],[X,Y+sy*c]],'#020405','#42d4ff',sw*1.6);}
}
var x0=t,y0=t,m1=[x0+k,y0],m2=[x0,y0+k],cx0=x0+A/2,cy0=y0+Hi/2,f=(1+sc)/2;
var p1=pr([cx0+(m1[0]-cx0)*f,cy0+(m1[1]-cy0)*f,0]),p2=pr([cx0+(m2[0]-cx0)*f,cy0+(m2[1]-cy0)*f,0]),hx=(p1[0]+p2[0])/2,hy=(p1[1]+p2[1])/2,ang=Math.atan2(p2[1]-p1[1],p2[0]-p1[0])*180/Math.PI;if(ang>90)ang-=180;if(ang<-90)ang+=180;
var hf=Math.min(fs*0.5,Math.sqrt(Math.pow(p2[0]-p1[0],2)+Math.pow(p2[1]-p1[1],2))/7);
g+='<text x="'+hx.toFixed(2)+'" y="'+hy.toFixed(2)+'" fill="#ffffff" font-size="'+hf+'" font-weight="bold" font-family="Arial,sans-serif" text-anchor="middle" dominant-baseline="middle" transform="rotate('+ang.toFixed(1)+' '+hx.toFixed(2)+' '+hy.toFixed(2)+')">'+fmt(v.Zb,1)+' hipotenusa</text>';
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
g+='<text x="'+(vbx+vbw/2)+'" y="'+by+'" fill="#9fd3ff" font-size="'+bfs+'" font-family="Arial,sans-serif" text-anchor="middle">tábua do duto: '+fmt(v.L,1)+' × '+fmt(v.Zb,1)+' cm (hipotenusa) · cateto '+fmt(v.c,1)+' cm</text>';
g+='<text x="'+(vbx+vbw/2)+'" y="'+(by+bfs*1.4)+'" fill="#9fd3ff" font-size="'+bfs+'" font-family="Arial,sans-serif" text-anchor="middle">canhão '+fmt(v.Lc,1)+' cm · madeira do falante recuada, falante virado para dentro</text>';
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
}
if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',init);}else{init();}
})();

