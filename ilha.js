// A ilha do Dudu na página: uma demonstração clicável, com dados de exemplo. Nada sai do navegador.
// Cada elemento com data-isl vira uma ilha; sem JavaScript, fica a imagem que está dentro dele.
(() => {
 const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
 const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
 const use = (id) => '<svg aria-hidden="true"><use href="#i-' + id + '"/></svg>';
 const TPL = `<div class="isl" data-t="inicio" role="region" aria-label="Ilha do Dudu, demonstração"><div class="bar"><div class="bl"><span class="sm">QUA 23 DEZ</span><span class="bd"><b>23</b><u></u><span>Quarta-feira<small>dezembro</small></span></span></div><button class="face" data-act="face" aria-label="Fazer carinho no Dudu" title="Fazer carinho no Dudu"><img src="img/neutro.png" alt=""></button><div class="brr"><span class="sm">09:41</span><span class="bt">09:41<u></u><i><svg><use href="#i-wifi"/></svg><svg class="btt" viewBox="0 0 26 14"><rect x=".8" y=".8" width="21" height="12.4" rx="3.6" fill="none" stroke="#fff" stroke-width="1.4"/><rect x="3" y="3" width="14" height="8" rx="1.8" fill="#fff"/><path d="M24 5v4" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/></svg></i></span></div></div><div class="panes"><div class="pane" data-p="inicio"><button class="hset l" data-act="hprev" aria-label="Página anterior" title="Página anterior"><svg><use href="#i-l"/></svg></button><div class="home" data-h="0"><div class="tile c-wx"><button class="cover" data-go="tempo" aria-label="Clima: 24 graus em Curitiba"></button><span class="tt"><svg><use href="#i-wx"/></svg>CLIMA</span><span class="sunny"></span><span class="num">24°</span><b>Curitiba</b><small>Céu limpo</small></div><div class="tile c-mu"><button class="cover" data-go="musica" aria-label="Abrir a música"></button><span class="tt"><svg><use href="#i-mus"/></svg>MÚSICA<em data-k="msrc">Spotify</em></span><div class="mrow"><span class="cv" data-k="cv"></span><div><strong data-k="title"></strong><small data-k="sub"></small></div></div><div class="mfoot"><div class="prog"><i><u data-k="pbar"></u></i><span><span data-k="ppos"></span><span data-k="pdur"></span></span></div><button class="rb" data-act="prev" aria-label="Anterior"><svg><use href="#i-prev"/></svg></button><button class="rb big" data-act="pp" data-pp aria-label="Pausar"><svg><use href="#i-pause"/></svg></button><button class="rb" data-act="next" aria-label="Próxima"><svg><use href="#i-next"/></svg></button></div></div><div class="tile c-fo"><button class="cover" data-go="foco" aria-label="Abrir o foco"></button><svg class="orb" viewBox="0 0 120 120"><circle cx="60" cy="60" r="50"/><circle data-k="horb" cx="60" cy="60" r="50" pathLength="100" stroke-dasharray="42 100" transform="rotate(-90 60 60)"/></svg><span class="tt"><svg><use href="#i-timer"/></svg>FOCO</span><span class="num s" data-k="ftime">25:00</span><small data-k="fstate">Pomodoro</small><button class="rb big pbr" data-act="fgo" data-fp aria-label="Começar o foco"><svg><use href="#i-play"/></svg></button></div></div><div class="home" data-h="1" hidden><div class="tile c-ta"><button class="cover" data-go="tarefas" aria-label="Abrir as tarefas"></button><span class="tt"><svg><use href="#i-task"/></svg>TAREFAS</span><span class="num" data-k="pend"></span><b>para fazer</b><small data-k="ptop"></small></div><div class="tile c-ag"><button class="cover" data-go="agenda" aria-label="Abrir a agenda"></button><span class="tt"><svg><use href="#i-cal"/></svg>AGENDA</span><span class="nx">12:40 – 13:40 · Reunião</span><span class="num">10:15</span><small>Reunião em 34 min · +1</small></div><div class="tile c-ha"><button class="cover" data-go="saude" aria-label="Abrir a saúde"></button><span class="tt"><svg><use href="#i-heart"/></svg>HÁBITOS</span><span class="num" data-k="goals"></span><small>metas batidas hoje</small></div></div><button class="hset r" data-act="hnext" aria-label="Próxima página" title="Próxima página"><svg><use href="#i-r"/></svg></button></div><div class="pane" data-p="dudu" hidden><div class="ask2"><small class="dim" data-k="q">Você: quanto falta pro Natal?</small><p class="a" data-k="a" aria-live="polite">Faltam 2 dias para o Natal. Quer que eu crie um lembrete para comprar os presentes?</p><div class="chips"><button class="c2" data-ask="vai chover essa semana?">Previsão da semana</button><button class="c2" data-ask="tarefa: comprar o presente até sexta">Criar uma tarefa</button><button class="c2" data-ask="toca uma rádio de rock">Tocar uma rádio</button><button class="c2" data-ask="começa um foco de 25 minutos">Começar um foco</button><button class="c2" data-ask="me conta uma piada">Uma piada</button></div><form class="askf"><input data-k="askin" placeholder="Pergunte outra coisa" aria-label="Pergunte outra coisa" autocomplete="off"><button class="mic" aria-label="Enviar"><svg><use href="#i-up"/></svg></button></form></div></div><div class="pane" data-p="agenda" hidden><div class="ag"><div class="head2"><div><span class="cap dim" data-k="agcap">Hoje</span><b data-k="agsum">2 reuniões · 1 lembrete</b></div><div class="seg" data-seg="ag"><i class="si"></i><button class="on" data-v="dia">Dia</button><button data-v="mes">Mês</button></div></div><div class="day" data-v="dia"><button class="ev2" style="left:22.5%;width:11%" data-toast="O nome da reunião fica escondido até você pedir."><b>Reunião</b>10:15</button><button class="ev2" style="left:46.6%;width:12%" data-toast="O nome da reunião fica escondido até você pedir."><b>Reunião</b>12:40</button><button class="ev2 rem" style="left:89%;width:11%" data-go="tarefas"><b>18:00</b>Relatório</button><div class="nowl" style="left:16.8%"></div><div class="hrs2"><span>8h</span><span>10h</span><span>12h</span><span>14h</span><span>16h</span><span>18h</span></div></div><div class="mon" data-v="mes" hidden><div class="mday"><span class="cap dim">Dia escolhido</span><b data-k="mdt"></b><ul data-k="mlist"></ul></div><div class="cal" data-k="cal"></div></div></div></div><div class="pane" data-p="foco" hidden><div class="fo"><div class="fl1"><div class="fh"><b data-k="fmode">Foco</b><small data-k="ftitle">Pronto para focar</small></div><div class="fd"><button class="rb" data-act="fstop" aria-label="Voltar ao começo" title="Voltar ao começo"><svg><use href="#i-back"/></svg></button><button class="dial" data-k="dial" aria-label="Começar o foco"><svg viewBox="0 0 160 160"><g data-k="fticks"></g><circle cx="80" cy="80" r="70" class="tr"/><circle data-k="fring" cx="80" cy="80" r="70" class="ar" pathLength="100" transform="rotate(-90 80 80)"/><g data-k="fdot"><circle cx="80" cy="10" r="7" fill="#fff"/></g></svg><span><b data-k="fbig">25:00</b><svg data-k="fic"><use href="#i-play"/></svg></span></button><button class="rb" data-act="fplus" aria-label="Mais 5 minutos" title="Mais 5 minutos">+5</button></div></div><div class="fl2"><span class="cap dim">Modos</span><div data-k="fmodes"></div></div><div class="fl3"><span class="cap dim">Alvo do foco</span><div data-k="ftg"></div></div></div></div><div class="pane" data-p="musica" hidden><div class="mu" data-k="mu"><div class="mart"><div class="vinyl"></div></div><div class="mr"><div class="seg" data-seg="mu"><i class="si"></i><button class="on" data-v="tocando">Tocando</button><button data-v="radios">Rádios</button></div><div class="mt"><small data-k="msub"></small><b data-k="mtitle"></b><span class="live" data-k="mly"></span></div><div class="stl" data-k="stl"></div><div class="mctl"><button data-act="prev" aria-label="Anterior"><svg><use href="#i-prev"/></svg></button><button class="pp" data-act="pp" data-pp aria-label="Pausar"><svg><use href="#i-pause"/></svg></button><button data-act="next" aria-label="Próxima"><svg><use href="#i-next"/></svg></button></div></div></div></div><div class="pane" data-p="tempo" hidden><div class="wx" data-k="wx" role="img" aria-label="Tempo em Curitiba, exemplo: 24 graus e céu limpo, próximas horas e próximos 5 dias"></div></div><div class="pane" data-p="noticias" hidden><div class="nw" data-k="nw"><div class="nwl"><span class="cap">Em destaque</span><p data-k="nhead"></p><small data-k="nwhen"></small><button class="c2 pri" data-toast="No app, o Dudu lê as cinco primeiras em voz alta.">Ouvir manchetes</button></div><div class="nwr"><div class="seg" data-seg="nw"><i class="si"></i><button class="on" data-v="brasil">Brasil</button><button data-v="mundo">Mundo</button></div><div class="nli" data-k="nli"></div></div></div></div><div class="pane" data-p="avisos" hidden><div class="av" data-k="avl"><div class="head2"><strong>Avisos <em data-k="avn"></em></strong><button class="c2" data-act="avclear">Limpar tudo</button></div><div class="avs" data-k="avs"></div></div><div class="cv2" data-k="avc" hidden><div class="head2"><div class="who"><button class="rb" data-act="avback" aria-label="Voltar aos avisos" title="Voltar"><svg><use href="#i-l"/></svg></button><span class="av0" data-k="avi"></span><span><b data-k="avw"></b><small class="dim">WhatsApp</small></span></div></div><div class="bbs" data-k="bbs" aria-live="polite"></div><form class="askf"><input data-k="wain" placeholder="Responder" aria-label="Responder" autocomplete="off"><button class="mic" aria-label="Enviar"><svg><use href="#i-up"/></svg></button></form></div></div><div class="pane" data-p="traduzir" hidden><div class="tr2"><div class="tc"><span class="tl" data-k="tl1"></span><textarea data-k="tin1" maxlength="200" aria-label="Texto para traduzir"></textarea><div class="chips"><button class="c2" data-act="trnext">Outro exemplo</button></div></div><button class="rb big" data-act="trswap" aria-label="Trocar os idiomas" title="Trocar os idiomas"><svg><use href="#i-swap"/></svg></button><div class="tc"><span class="tl" data-k="tl2"></span><p data-k="tout" aria-live="polite"></p><div class="chips"><button class="c2" data-act="trcopy">Copiar</button></div></div></div></div><div class="pane" data-p="apps" hidden><div class="ap"><div class="ap3"><button data-toast="No app, tira um print da tela inteira."><svg><use href="#i-cam"/></svg>Print</button><button data-toast="No app, abre o recorte de tela do Windows."><svg><use href="#i-crop"/></svg>Recorte</button><button data-toast="No app, grava a tela com a Ferramenta de Captura."><span class="rec"></span>Gravar</button></div><div class="apg"><button data-toast="No app, abre as suas notas."><i style="background:#B45309"><svg><use href="#i-note"/></svg></i>Notas</button><button data-toast="No app, copia o texto de um pedaço da tela."><i style="background:#2563EB"><svg><use href="#i-text"/></svg></i>Texto</button><button data-toast="No app, vira um conta-gotas para pegar uma cor."><i style="background:#E11D48"><svg><use href="#i-pal"/></svg></i>Cor</button><button data-toast="No app, abre o Explorador de Arquivos."><i style="background:#047857"><svg><use href="#i-fold"/></svg></i>Arquivos</button><button data-toast="No app, abre a Calculadora."><i style="background:#6D28D9"><svg><use href="#i-calc"/></svg></i>Calculadora</button><button data-toast="No app, você adiciona até 9 atalhos seus."><i style="background:#26272B"><svg><use href="#i-plus"/></svg></i>Adicionar</button></div></div></div><div class="pane" data-p="controles" hidden><div class="ct"><button class="vs" data-vs="br" aria-label="Brilho" role="slider" aria-valuemin="0" aria-valuemax="100" aria-valuenow="70"><span class="fl" style="height:70%"></span><span class="v">70%</span><svg><use href="#i-sun"/></svg></button><button class="vs" data-vs="vo" aria-label="Volume" role="slider" aria-valuemin="0" aria-valuemax="100" aria-valuenow="40"><span class="fl" style="height:40%"></span><span class="v">40%</span><svg><use href="#i-spk"/></svg></button><div class="tl3"><button class="tg2 on" data-tg="Ligado|Desligado"><i><svg><use href="#i-wifi"/></svg></i><span><b>Wi-Fi</b><small>Ligado</small></span></button><button class="tg2 on" data-tg="Ligado|Desligado"><i><svg><use href="#i-bt"/></svg></i><span><b>Bluetooth</b><small>Ligado</small></span></button><button class="tg2" data-toast="No app, abre o ajuste da luz noturna do Windows."><i><svg><use href="#i-moon"/></svg></i><span><b>Luz noturna</b><small>Abrir ajuste</small></span></button><button class="tg2" data-act="fgo" data-k="cfo"><i><svg><use href="#i-timer"/></svg></i><span><b>Foco</b><small>Parado</small></span></button><button class="tg2" data-tg="Som desligado|Som ligado"><i><svg><use href="#i-mute"/></svg></i><span><b>Mudo</b><small>Som ligado</small></span></button><button class="tg2 bat" data-toast="Bateria em 82%, carregando."><i><svg><use href="#i-bolt"/></svg></i><span><b>Bateria</b><small>Na tomada</small></span></button></div><div class="seg en" data-seg="en"><i class="si"></i><button data-v="eco">Economia</button><button class="on" data-v="eq">Equilibrado</button><button data-v="des">Desempenho</button></div></div></div><div class="pane" data-p="sistema" hidden><div class="sy2"><div class="head2"><span class="cap dim">Núcleos</span><small class="mono dim" data-k="sysum"></small></div><div class="cores" data-k="cores"></div><div class="syg" data-k="syg"></div></div></div><div class="pane" data-p="tarefas" hidden><div class="tk"><div class="head2"><div class="tkh"><svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="16"/><circle data-k="tring" cx="20" cy="20" r="16" pathLength="100" transform="rotate(-90 20 20)"/><text data-k="tpct" x="20" y="24.4" text-anchor="middle"></text></svg><span><b>Tarefas</b><small class="dim" data-k="tcount"></small></span></div><div class="wk" data-k="wk"></div><button class="rb inv" data-act="tnew" aria-label="Nova tarefa" title="Nova tarefa"><svg><use href="#i-plus"/></svg></button></div><div class="tkb"><div class="tks" data-k="tks"></div><div class="tkl"><div class="tkc" data-k="tkc"></div><input class="tin" data-k="tin" placeholder="Nova tarefa. Ex.: ligar para o banco até sexta, urgente" aria-label="Nova tarefa" hidden><div class="trs" data-k="trs"></div></div></div></div></div><div class="pane" data-p="saude" hidden><div class="sd" data-k="sd"><div class="sda"><div class="sdh"><svg><use href="#i-heart"/></svg><span><b>Saúde</b><small class="dim" data-k="sat"></small></span></div><div class="sdm"><svg class="rings" viewBox="0 0 100 100" data-k="rings" role="img" aria-label="Anéis dos hábitos"></svg><div class="hbs" data-k="hbs"></div></div><div class="brk"><button data-br="levantar"><i style="color:#4ADE80"><svg><use href="#i-hab"/></svg></i><span><b>Levantar</b>3 min</span></button><button data-br="respirar"><i style="color:#B6A0FF"><svg><use href="#i-wind"/></svg></i><span><b>Respirar</b>1 min</span></button><button data-br="alongar"><i style="color:#FBA94C"><svg><use href="#i-timer"/></svg></i><span><b>Alongar</b>2 min</span></button><button data-br="olhos"><i style="color:#60A5FA"><svg><use href="#i-eye"/></svg></i><span><b>Olhos</b>20 s</span></button></div></div><div class="wt"><span class="cap dim">Água</span><button class="cup" data-act="water" aria-label="Beber uma dose de água" title="Beber uma dose"><span class="wv" data-k="wv"></span></button><div><b data-k="wl"></b><small class="dim">de 2 L hoje</small><div class="wb"><button class="rb" data-act="unwater" aria-label="Tirar uma dose">−</button><button class="c2 pri" data-act="water">Beber</button></div></div></div></div><div class="bk" data-k="bk" hidden><div class="bkr"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="54"/><circle data-k="bring" cx="60" cy="60" r="54" pathLength="100" transform="rotate(-90 60 60)"/></svg><i data-k="borb"></i><b data-k="bnum"></b></div><div><small class="dim" data-k="binfo"></small><strong data-k="bt1" aria-live="polite"></strong><span class="dim" data-k="bt2"></span></div><button class="c2 pri" data-act="bend">Encerrar</button></div></div><div class="toast" role="status"><span data-k="toast"></span><button data-act="undo" data-k="undo" hidden>Desfazer</button></div></div><div class="nav2"><button class="ib" data-act="tnew" aria-label="Nova tarefa" title="Nova tarefa"><svg><use href="#i-plus"/></svg></button><u></u><div class="tabs" role="tablist" aria-label="Telas da ilha"><i class="tind" aria-hidden="true"></i><button class="tb" role="tab" data-tab="inicio" aria-label="Início" title="Início"><svg><use href="#i-home"/></svg><span>Início</span></button><button class="tb" role="tab" data-tab="dudu" aria-label="Dudu" title="Dudu"><svg><use href="#i-dudu"/></svg><span>Dudu</span></button><button class="tb" role="tab" data-tab="agenda" aria-label="Agenda" title="Agenda"><svg><use href="#i-cal"/></svg><span>Agenda</span></button><button class="tb" role="tab" data-tab="foco" aria-label="Foco" title="Foco"><svg><use href="#i-moon"/></svg><span>Foco</span></button><button class="tb" role="tab" data-tab="musica" aria-label="Música" title="Música"><svg><use href="#i-mus"/></svg><span>Música</span></button><button class="tb" role="tab" data-tab="tempo" aria-label="Tempo" title="Tempo"><svg><use href="#i-wx"/></svg><span>Tempo</span></button><button class="tb" role="tab" data-tab="noticias" aria-label="Notícias" title="Notícias"><svg><use href="#i-news"/></svg><span>Notícias</span></button><button class="tb" role="tab" data-tab="avisos" aria-label="Avisos" title="Avisos"><svg><use href="#i-bell"/></svg><span>Avisos</span><em></em></button><button class="tb" role="tab" data-tab="traduzir" aria-label="Traduzir" title="Traduzir"><svg><use href="#i-trad"/></svg><span>Traduzir</span></button><button class="tb" role="tab" data-tab="apps" aria-label="Apps" title="Apps"><svg><use href="#i-apps"/></svg><span>Apps</span></button><button class="tb" role="tab" data-tab="controles" aria-label="Controles" title="Controles"><svg><use href="#i-ctl"/></svg><span>Controles</span></button><button class="tb" role="tab" data-tab="sistema" aria-label="Sistema" title="Sistema"><svg><use href="#i-sys"/></svg><span>Sistema</span></button><button class="tb" role="tab" data-tab="tarefas" aria-label="Tarefas" title="Tarefas"><svg><use href="#i-task"/></svg><span>Tarefas</span></button><button class="tb" role="tab" data-tab="saude" aria-label="Saúde" title="Saúde"><svg><use href="#i-heart"/></svg><span>Saúde</span></button></div><u></u><button class="ib" data-toast="No app, abre as configurações." aria-label="Ajustes" title="Ajustes"><svg><use href="#i-gear"/></svg></button><button class="ib" data-act="voz" aria-label="Respostas faladas: ligadas" title="Respostas faladas: ligadas"><svg><use href="#i-spk"/></svg></button></div></div>`;
 const STATIONS = [['Rádio Aurora', '#55B8EC'], ['Jazz da Tarde', '#F472B6'], ['Rock 24h', '#EF4444'], ['Lo-fi Estudo', '#A78BFA'], ['Samba Raiz', '#F59E0B'], ['Pop Brasil', '#22C55E'], ['Notícias Agora', '#FB7185'], ['Rádio Praia', '#2DD4BF'], ['Indie Café', '#E879F9'], ['Clássica FM', '#D6D3D1']];
 const SONGS = [['Café das Sete', 'Banda Exemplo', 203, '#C06A9A', ['A chaleira canta cedo', 'e a cidade acordou devagar', 'Deixa a música tocar mais alto', 'que hoje o dia vai clarear']], ['Estrada Aberta', 'Os Exemplares', 187, '#E0703A', ['Põe o mapa no banco de trás', 'a janela já sabe o caminho', 'Vai, estrada, vai']], ['Chuva na Janela', 'Lo-fi de Exemplo', 154, '#5B7BE0', ['♪', 'Pinga, pinga no telhado', 'e eu aqui de pé descalço']]];
 const NEWS = {
  brasil: [['Bancos têm horário especial na semana do Natal e do Ano-Novo', 'há 12 min'], ['Previsão indica calor acima da média no Sul até domingo', 'há 25 min'], ['Inscrições para o vestibular de verão terminam na sexta', 'há 41 min'], ['Estradas do litoral devem ter mais movimento amanhã', 'há 1 h'], ['Parques abrem em horário estendido no feriado', 'há 2 h']],
  mundo: [['Países fecham acordo para reduzir o plástico nos oceanos', 'há 8 min'], ['Telescópio registra a imagem mais nítida de uma galáxia distante', 'há 30 min'], ['Neve fecha aeroportos no norte da Europa', 'há 52 min'], ['Feira de tecnologia mostra robôs que dobram roupas', 'há 1 h'], ['Cientistas descobrem nova espécie de sapo na Amazônia peruana', 'há 3 h']]
 };
 const ANSWERS = [
  [/chuv|tempo|clima|previs/, 'Sol até sexta em Curitiba. Sábado tem 70% de chance de chuva.'],
  [/piada/, 'Por que o cachorro foi ao cinema? Porque ouviu dizer que o filme era de tirar o chapéu. Desculpa.'],
  [/natal/, 'Faltam 2 dias para o Natal. Quer que eu crie um lembrete para comprar os presentes?'],
  [/d[oó]lar/, 'No app eu busco a cotação na hora. Aqui é só uma demonstração.'],
  [/timer|lembr/, 'Lembrete criado. Eu aviso com um som na hora.'],
  [/^(oi|ol[aá]|bom dia|boa tarde|boa noite)/, 'Oi! Estou aqui no topo da tela. É só pedir.']
 ];
 const TR = [
  ['Vamos mudar a reunião para quinta de manhã, assim a equipe toda consegue participar.', "Let's move the meeting to Thursday morning so the whole team can join."],
  ['Obrigado pela resposta rápida. A nova versão já está pronta para teste.', 'Thank you for the quick reply. The new version is ready for testing.'],
  ['Você pode me enviar o arquivo até sexta-feira?', 'Could you send me the file by Friday?'],
  ['Bom dia', 'Good morning'], ['Obrigado', 'Thank you'], ['Como você está?', 'How are you?'], ['Oi', 'Hi'], ['Eu te amo', 'I love you'], ['Bom trabalho', 'Good job'], ['Até amanhã', 'See you tomorrow'], ['Cachorro', 'Dog']
 ];
 const MODES = [['Foco', 25], ['Pausa curta', 5], ['Pausa longa', 15], ['Timer rápido', 10], ['Personalizado', 45]];
 const BREAKS = {
  levantar: [180, 'Levantar', [['Levante e ande um pouco', 'Pode ir. Eu aviso quando acabar', 60], ['Beba um copo de água', 'Aproveite que está de pé', 60], ['Estique as pernas', 'Falta pouco', 60]]],
  respirar: [64, 'Respirar', [['Puxe o ar', 'Devagar, pelo nariz', 4], ['Segure', 'Ombros soltos', 4], ['Solte o ar', 'Devagar, pela boca', 4], ['Espere', 'Já vem a próxima', 4]]],
  alongar: [120, 'Alongar', [['Gire os ombros', 'Para trás, sem pressa', 30], ['Incline a cabeça', 'Um lado e depois o outro', 30], ['Estique os braços', 'Mãos para cima', 30], ['Solte os punhos', 'Gire dos dois lados', 30]]],
  olhos: [20, 'Olhos', [['Olhe para longe', 'Algo a uns seis metros', 20]]]
 };
 // tempo
 const WXI = {
  sol: '<circle cx="10" cy="10" r="3.4"/><path d="M10 2.4v1.6M10 16v1.6M2.4 10H4M16 10h1.6M4.6 4.6l1.1 1.1M14.3 14.3l1.1 1.1M4.6 15.4l1.1-1.1M14.3 5.7l1.1-1.1"/>',
  solnuvem: '<path d="M7 2.8v1.1M2.8 7h1.1M4 4l.8.8M10.2 4l-.8.8"/><path d="M4.9 8.4A2.6 2.6 0 0 1 9.3 6"/><path d="M7.2 16h7.6a2.9 2.9 0 0 0 .3-5.8 4.4 4.4 0 0 0-8.4.6A2.6 2.6 0 0 0 7.2 16z"/>',
  nuvem: '<path d="M6 15.5h8.5a3.3 3.3 0 0 0 .3-6.6A5 5 0 0 0 5.2 9.6 3 3 0 0 0 6 15.5z"/>',
  raio: '<path d="M6 12.6h8.5a3.1 3.1 0 0 0 .3-6.2A4.7 4.7 0 0 0 5.3 7 2.8 2.8 0 0 0 6 12.6z"/><path d="M10.6 13.2 9 15.8h2.4l-1.6 2.6"/>'
 };
 const wi = (k) => '<svg class="wi" viewBox="0 0 20 20" fill="none" stroke="#F2F4F8" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + WXI[k] + '</svg>';
 const HRS = [['Agora', 24, 'sol'], ['10h', 25, 'sol'], ['11h', 26, 'sol'], ['12h', 27, 'solnuvem'], ['13h', 28, 'solnuvem'], ['14h', 28, 'nuvem']];
 const DAYS = [['Hoje', 'sol', 17, 28], ['Qui', 'solnuvem', 16, 27], ['Sex', 'sol', 18, 29], ['Sáb', 'raio', 19, 25], ['Dom', 'nuvem', 17, 24]];
 const weather = () => {
  const xs = HRS.map((h, i) => 25 + i * 50), ys = HRS.map(h => 40 - (h[1] - 22) / 7 * 32);
  let d = 'M' + xs[0] + ' ' + ys[0];
  for (let i = 1; i < xs.length; i++) { const mx = (xs[i - 1] + xs[i]) / 2; d += ' C' + mx + ' ' + ys[i - 1] + ' ' + mx + ' ' + ys[i] + ' ' + xs[i] + ' ' + ys[i]; }
  const pct = (v) => ((v - 16) / 13 * 100).toFixed(1) + '%';
  return '<div class="wxa"><div class="city">Curitiba, Paraná</div><div class="now"><b>24°</b>' + wi('sol') + '</div><p class="d">Céu limpo</p><p>Máx 28° · Mín 17°</p><p>Sensação de 25°</p><div class="sun"><span>Nasce 05:23</span><span>Põe 19:06</span></div></div>' +
   '<div class="wxh"><h4>Próximas horas</h4><div class="hr">' + HRS.map(h => '<div><span>' + h[0] + '</span>' + wi(h[2]) + '<b>' + h[1] + '°</b></div>').join('') + '</div><div class="ch"><svg viewBox="0 0 300 48" preserveAspectRatio="none" aria-hidden="true"><path d="' + d + ' L275 48 L25 48Z" fill="#4D8CFF" fill-opacity=".22"/><path d="' + d + '" fill="none" stroke="#fff" stroke-width="1.6" vector-effect="non-scaling-stroke"/></svg></div><div class="ft"><div>Umidade<b>58%</b></div><div>Vento<b>9 km/h</b></div><div>UV 7<b>Alto</b></div></div></div>' +
   '<div class="wxd"><h4>Próximos 5 dias</h4><ul>' + DAYS.map(x => '<li><span>' + x[0] + '</span>' + wi(x[1]) + '<em>' + x[2] + '°</em><span class="rg"><i style="left:' + pct(x[2]) + ';right:calc(100% - ' + pct(x[3]) + ')"></i></span><b>' + x[3] + '°</b></li>').join('') + '</ul></div>';
 };
 const mmss = (s) => String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(Math.floor(s % 60)).padStart(2, '0');
 const ms = (s) => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
 const clock = (m) => String(Math.floor(m / 60) % 24).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');

 function make(slot) {
  const box = document.createElement('div'); box.innerHTML = TPL;
  const isl = box.firstElementChild;
  slot.replaceWith(isl);
  const q = (s) => isl.querySelector(s), qa = (s) => [...isl.querySelectorAll(s)];
  const kk = {}; qa('[data-k]').forEach(e => { kk[e.dataset.k] = e; });
  const k = (n) => kk[n];
  const api = { el: isl, onTab: null };
  const act = {};
  let vis = true;

  // aviso com Desfazer, como no app
  let toastT = 0, undo = null;
  const toast = (t, back) => { k('toast').textContent = t; undo = back || null; k('undo').hidden = !back; const e = q('.toast'); e.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => e.classList.remove('on'), back ? 5000 : 2400); };
  act.undo = () => { if (undo) undo(); undo = null; q('.toast').classList.remove('on'); };

  // abas: a cápsula branca desliza até a escolhida
  const tabs = qa('.tb'), ind = q('.tind'), bar = q('.tabs');
  const moveInd = (b) => { ind.style.width = b.offsetWidth + 'px'; ind.style.transform = 'translateX(' + b.offsetLeft + 'px)'; };
  function show(id, sub, quiet) {
   isl.dataset.t = id;
   tabs.forEach(b => { const on = b.dataset.tab === id; b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1; });
   qa('.pane').forEach(p => {
    const on = p.dataset.p === id;
    if (on && p.hidden) { p.hidden = false; if (!RM && !quiet) { p.classList.remove('enter'); void p.offsetWidth; p.classList.add('enter'); } }
    else if (!on) p.hidden = true;
   });
   const b = tabs.find(x => x.dataset.tab === id);
   moveInd(b);
   if (bar.scrollWidth > bar.clientWidth + 2) bar.scrollTo({ left: b.offsetLeft - (bar.clientWidth - b.offsetWidth) / 2, behavior: RM || quiet ? 'auto' : 'smooth' });
   qa('.seg').forEach(placeSeg);
   if (sub !== 'pausa') endBreak();
   if (id === 'saude' && sub === 'pausa') startBreak('respirar');
   if (id === 'avisos') sub === 'conversa' ? openChat(notes.find(n => n.wa) || notes0[0]) : closeChat();
   if (id === 'sistema') drawSys();
   if (api.onTab) api.onTab(id, sub);
  }
  api.show = show;
  tabs.forEach(b => b.addEventListener('click', () => show(b.dataset.tab)));
  bar.addEventListener('keydown', (e) => {
   const i = tabs.findIndex(b => b.getAttribute('aria-selected') === 'true');
   const n = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
   if (n === undefined) return;
   e.preventDefault(); const b = tabs[(n + tabs.length) % tabs.length]; show(b.dataset.tab); b.focus({ preventScroll: true });
  });

  // chaves (Dia/Mês, Tocando/Rádios, Brasil/Mundo, energia)
  function placeSeg(seg) { const on = seg.querySelector('button.on'), si = seg.querySelector('.si'); if (on && on.offsetWidth) { si.style.width = on.offsetWidth + 'px'; si.style.transform = 'translateX(' + on.offsetLeft + 'px)'; } }
  const segH = {};
  qa('.seg').forEach(seg => seg.addEventListener('click', (e) => {
   const b = e.target.closest('button'); if (!b) return;
   seg.querySelectorAll('button').forEach(x => { x.classList.toggle('on', x === b); });
   placeSeg(seg); segH[seg.dataset.seg](b.dataset.v);
  }));

  isl.addEventListener('click', (e) => {
   const g = e.target.closest('[data-go]'); if (g) { show(g.dataset.go); return; }
   const t = e.target.closest('[data-toast]'); if (t) { toast(t.dataset.toast); return; }
   const a = e.target.closest('[data-act]'); if (a && act[a.dataset.act]) act[a.dataset.act](a);
  });
  act.voz = (a) => { const off = a.dataset.off !== '1'; a.dataset.off = off ? '1' : ''; a.title = 'Respostas faladas: ' + (off ? 'desligadas' : 'ligadas'); a.setAttribute('aria-label', a.title); a.querySelector('use').setAttribute('href', off ? '#i-mute' : '#i-spk'); toast(off ? 'As respostas não vão ser faladas.' : 'As respostas voltam a ser faladas.'); };
  let faceT = 0;
  const face = q('.face img');
  const mood = () => { face.src = 'img/' + (brk ? 'pensando' : music.play ? 'fones' : 'neutro') + '.png'; };
  act.face = () => { face.src = 'img/feliz.png'; const b = q('.face'); b.classList.remove('hop'); void b.offsetWidth; b.classList.add('hop'); clearTimeout(faceT); faceT = setTimeout(mood, 1600); };

  // ----- Início: duas páginas -----
  let page = 0;
  const goPage = (d) => { page = (page + d + 2) % 2; qa('.home').forEach(h => { const on = +h.dataset.h === page; h.hidden = !on; if (on && !RM) { h.classList.remove('sl', 'sr'); void h.offsetWidth; h.classList.add(d > 0 ? 'sr' : 'sl'); } }); };
  act.hnext = () => goPage(1); act.hprev = () => goPage(-1);

  // ----- Dudu -----
  const ask = (txt) => {
   const t = txt.trim(); if (!t) return;
   k('q').textContent = 'Você: ' + t;
   const a = k('a'), l = t.toLowerCase(); a.style.opacity = .35; a.textContent = '…';
   let r;
   const m = l.match(/^(?:tarefa|anota)\s*:?\s*(.+)/);
   if (m) { const n = addTask(t.slice(t.length - m[1].length)); r = 'Anotei: “' + n.t + '”. Está na aba Tarefas.'; }
   else if (/foco|pomodoro/.test(l)) { if (!focus.run) focusGo(); r = 'Foco começado. Eu aviso quando acabar.'; }
   else if (/r[aá]dio|toca|m[uú]sica/.test(l)) { const s = STATIONS.find(x => l.includes(x[0].split(' ')[0].toLowerCase()) && x[0][0] !== 'R' ) || (/rock/.test(l) ? STATIONS[2] : STATIONS[0]); music.src = 'rd'; music.st = s[0]; music.play = true; drawMusic(); r = 'Tocando a rádio ' + s[0].replace(/^Rádio /, '') + '.'; }
   else if (/bebi|[aá]gua/.test(l)) { act.water(); r = 'Marquei uma dose de água.'; }
   else { const h = ANSWERS.find(x => x[0].test(l)); r = h ? h[1] : 'No app, essa pergunta vai para a IA que você escolher. Aqui no site eu só sei algumas respostas de exemplo.'; }
   setTimeout(() => { a.textContent = r; a.style.opacity = 1; }, RM ? 0 : 420);
  };
  q('[data-p=dudu] form').addEventListener('submit', (e) => { e.preventDefault(); ask(k('askin').value); k('askin').value = ''; });
  qa('[data-ask]').forEach(b => b.addEventListener('click', () => ask(b.dataset.ask)));

  // ----- Agenda -----
  segH.ag = (v) => { q('.day').hidden = v !== 'dia'; q('.mon').hidden = v !== 'mes'; k('agcap').textContent = v === 'dia' ? 'Hoje' : 'Mês'; k('agsum').textContent = v === 'dia' ? '2 reuniões · 1 lembrete' : 'Dezembro de 2026'; };
  const MEET = { 2: 1, 4: 1, 7: 1, 9: 2, 10: 1, 11: 3, 14: 1, 16: 1, 17: 1, 18: 2, 21: 1, 22: 1, 23: 2, 28: 1, 29: 2 }, TASKD = { 24: 'Revisar a apresentação', 26: 'Renovar o seguro' };
  const WD = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
  const pickDay = (d) => {
   k('cal').querySelectorAll('button').forEach(b => b.classList.toggle('sel', +b.dataset.d === d));
   k('mdt').textContent = WD[(d + 1) % 7] + ', ' + d;
   const it = d === 23 ? [['10:15', 'Reunião'], ['12:40', 'Reunião'], ['18:00', 'Relatório']] : ['09:00', '11:00', '15:00'].slice(0, MEET[d] || 0).map(h => [h, 'Reunião']);
   if (TASKD[d]) it.push(['prazo', TASKD[d]]);
   k('mlist').innerHTML = it.length ? it.map(x => '<li><span>' + x[0] + '</span>' + esc(x[1]) + '</li>').join('') : '<li class="dim">Dia livre</li>';
  };
  k('cal').innerHTML = [...'DSTQQSS'].map(x => '<span class="wd">' + x + '</span>').join('') + '<i></i><i></i>' + Array.from({ length: 31 }, (_, i) => { const d = i + 1, m = MEET[d] || 0; return '<button data-d="' + d + '" class="' + (d < 23 ? 'past ' : '') + (d === 23 ? 'today ' : '') + (TASKD[d] ? 'prz' : '') + '" aria-label="' + d + ' de dezembro">' + d + (m ? '<span class="dt">' + '<i></i>'.repeat(m) + '</span>' : '') + '</button>'; }).join('');
  k('cal').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) pickDay(+b.dataset.d); });
  pickDay(23);

  // ----- Foco -----
  const focus = { m: 0, total: 1500, left: 1500, run: false, tg: -1 };
  const TG = [['Reunião', '10:15 – 10:45'], ['Reunião', '12:40 – 13:40'], ['Enviar o relatório', 'Tarefa · 18:00']];
  k('fticks').innerHTML = Array.from({ length: 60 }, (_, i) => '<path d="M80 ' + (i % 5 ? 20 : 18) + 'V26" transform="rotate(' + i * 6 + ' 80 80)"/>').join('');
  function drawFocus() {
   const f = focus, p = Math.min(1, f.left / 3600), mid = f.left < f.total && !f.run;
   k('fbig').textContent = k('ftime').textContent = mmss(f.left);
   k('fring').setAttribute('stroke-dasharray', (p * 100).toFixed(2) + ' 100'); k('fdot').setAttribute('transform', 'rotate(' + (p * 360).toFixed(1) + ' 80 80)');
   k('horb').setAttribute('stroke-dasharray', (f.left / f.total * 100).toFixed(1) + ' 100');
   const st = f.run ? 'Termina às ' + clock(581 + Math.ceil(f.left / 60)) : mid ? 'Pausado' : 'Pronto para começar';
   k('ftitle').textContent = st + (f.tg >= 0 ? ' · ' + TG[f.tg][0] : ''); k('fstate').textContent = f.run || mid ? st : 'Pomodoro'; k('fmode').textContent = MODES[f.m][0];
   const ic = f.run ? '#i-pause' : '#i-play', lb = f.run ? 'Pausar o foco' : 'Começar o foco';
   k('fic').querySelector('use').setAttribute('href', ic); k('dial').setAttribute('aria-label', lb);
   qa('[data-fp]').forEach(b => { b.querySelector('use').setAttribute('href', ic); b.setAttribute('aria-label', lb); });
   k('cfo').classList.toggle('on', f.run); k('cfo').querySelector('small').textContent = f.run ? 'Rodando' : mid ? 'Pausado' : 'Parado';
   q('.fo').classList.toggle('run', f.run);
  }
  function drawFocusLists() {
   k('fmodes').innerHTML = MODES.map((m, i) => '<button class="fm' + (i === focus.m ? ' on' : '') + '" data-m="' + i + '" aria-pressed="' + (i === focus.m) + '">' + m[0] + '<span>' + m[1] + ' min</span></button>').join('');
   k('ftg').innerHTML = TG.map((t, i) => '<div class="tg"><span><b>' + t[0] + '</b>' + t[1] + '</span><button class="c2' + (focus.tg === i ? ' pri' : '') + '" data-g="' + i + '" aria-pressed="' + (focus.tg === i) + '">' + (focus.tg === i ? 'Escolhido' : 'Escolher') + '</button></div>').join('');
  }
  const focusGo = () => { focus.run = !focus.run; drawFocus(); };
  act.fgo = focusGo;
  act.fplus = () => { focus.left = Math.min(3600, focus.left + 300); focus.total = Math.max(focus.total, focus.left); drawFocus(); };
  act.fstop = () => { focus.run = false; focus.total = focus.left = MODES[focus.m][1] * 60; drawFocus(); };
  k('fmodes').addEventListener('click', (e) => { const b = e.target.closest('[data-m]'); if (b) { focus.m = +b.dataset.m; act.fstop(); drawFocusLists(); k('fmodes').children[focus.m].focus({ preventScroll: true }); } });
  k('ftg').addEventListener('click', (e) => { const b = e.target.closest('[data-g]'); if (b) { const i = +b.dataset.g; focus.tg = focus.tg === i ? -1 : i; drawFocusLists(); drawFocus(); } });
  { // no meio: começa e pausa; no anel, parado: arraste para escolher os minutos
   const d = k('dial'); let drag = false, moved = false;
   const at = (e) => { const r = d.getBoundingClientRect(), x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2; return { far: Math.hypot(x, y) / (r.width / 2), min: Math.max(1, Math.round(((Math.atan2(x, -y) * 180 / Math.PI + 360) % 360) / 6)) }; };
   const set = (m) => { focus.total = focus.left = m * 60; drawFocus(); };
   d.addEventListener('pointerdown', (e) => { const p = at(e); moved = false; if (!focus.run && p.far > .72) { drag = moved = true; d.setPointerCapture(e.pointerId); set(p.min); } });
   d.addEventListener('pointermove', (e) => { if (drag) set(at(e).min); });
   ['pointerup', 'pointercancel'].forEach(n => d.addEventListener(n, () => { drag = false; }));
   d.addEventListener('click', () => { if (moved) { moved = false; return; } focusGo(); });
   d.addEventListener('keydown', (e) => { const v = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1 }[e.key]; if (v && !focus.run) { e.preventDefault(); set(Math.max(1, Math.min(60, Math.round(focus.left / 60) + v))); } });
  }

  // ----- Música -----
  const music = { src: 'sp', i: 0, st: 'Rádio Aurora', play: true, pos: 74 };
  function drawMusic() {
   const rd = music.src === 'rd', s = SONGS[music.i], st = STATIONS.find(x => x[0] === music.st);
   isl.style.setProperty('--st', rd ? st[1] : s[3]);
   const t = rd ? music.st : s[0], sub = rd ? 'Rádio ao vivo' : s[1];
   k('title').textContent = k('mtitle').textContent = t; k('sub').textContent = sub; k('msub').textContent = rd ? 'Rádio' : s[1] + ' · Spotify'; k('msrc').textContent = rd ? 'Rádio' : 'Spotify';
   k('mu').classList.toggle('paused', !music.play);
   qa('[data-pp]').forEach(b => { b.querySelector('use').setAttribute('href', music.play ? '#i-pause' : '#i-play'); b.setAttribute('aria-label', music.play ? 'Pausar' : 'Tocar'); });
   k('stl').querySelectorAll('.stb').forEach(b => { const on = rd && music.play && b.dataset.st === music.st; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
   clearTimeout(faceT); mood(); drawPos();
  }
  function drawPos() {
   const rd = music.src === 'rd', s = SONGS[music.i];
   k('pbar').style.width = rd ? '100%' : (music.pos / s[2] * 100).toFixed(1) + '%'; k('ppos').textContent = rd ? 'ao vivo' : ms(music.pos); k('pdur').textContent = rd ? '' : ms(s[2]);
   k('mly').textContent = rd ? '● AO VIVO' : s[4][Math.floor(music.pos / 5) % s[4].length];
  }
  const step = (d) => { if (music.src === 'rd') { const i = STATIONS.findIndex(x => x[0] === music.st); music.st = STATIONS[(i + d + STATIONS.length) % STATIONS.length][0]; } else { music.i = (music.i + d + SONGS.length) % SONGS.length; music.pos = 0; } music.play = true; drawMusic(); };
  act.next = () => step(1); act.prev = () => step(-1); act.pp = () => { music.play = !music.play; drawMusic(); };
  k('stl').innerHTML = STATIONS.map(s => '<button class="stb" data-st="' + s[0] + '"><i style="background:' + s[1] + '"></i><span>' + s[0] + '</span></button>').join('');
  k('stl').addEventListener('click', (e) => { const b = e.target.closest('.stb'); if (!b) return; if (music.src === 'rd' && music.st === b.dataset.st && music.play) music.play = false; else { music.src = 'rd'; music.st = b.dataset.st; music.play = true; } drawMusic(); });
  segH.mu = (v) => { k('mu').classList.toggle('rad', v === 'radios'); if (v === 'tocando' && music.src === 'rd' && !music.play) { music.src = 'sp'; drawMusic(); } };

  k('wx').innerHTML = weather();

  // ----- Notícias -----
  segH.nw = (v) => { const l = NEWS[v]; k('nw').classList.toggle('world', v === 'mundo'); k('nhead').textContent = l[0][0]; k('nwhen').textContent = l[0][1]; k('nli').innerHTML = l.slice(1).map(n => '<div>' + n[0] + '<small>' + n[1] + '</small></div>').join(''); };
  segH.nw('brasil');

  // ----- Avisos e conversa -----
  const notes0 = [{ n: 'Mariana', c: '#2F5BD0', app: 'WhatsApp', w: '1 min', wa: 1, m: ['Estou chegando', 'Pegamos a mesa perto da janela', 'Você vem almoçar?'], r: 'Combinado, te espero!' }, { n: 'Equipe de Vendas', c: '#1D7A3E', app: 'Outlook', w: '12 min', m: ['Resumo da semana'] }, { n: 'Pedro', c: '#B4480F', app: 'WhatsApp', w: '25 min', wa: 1, m: ['Conseguiu ver o arquivo?'], r: 'Perfeito, obrigado!' }];
  let notes = notes0.slice(), chat = null;
  function drawNotes() {
   const n = notes.reduce((a, x) => a + x.m.filter(y => typeof y === 'string').length, 0);
   k('avn').textContent = n; const bdg = q('.tb[data-tab=avisos] em'); bdg.textContent = n; bdg.hidden = !n; q('[data-act=avclear]').hidden = !n;
   k('avs').innerHTML = notes.length ? notes.map((x, i) => '<div class="avr"><button class="cover" data-op="' + i + '" aria-label="Abrir ' + x.n + '"></button><span class="av0" style="background:' + x.c + '">' + x.n[0] + '</span><span class="avt"><small>' + x.app + ' · ' + x.w + '</small><b>' + x.n + '</b><small>' + esc([].concat(x.m[x.m.length - 1])[0]) + '</small></span>' + (x.wa ? '<button class="c2" data-op="' + i + '">Responder</button>' : '') + '<button class="rb" data-del="' + i + '" aria-label="Dispensar ' + x.n + '" title="Dispensar">×</button></div>').join('') : '<p class="empty">Tudo lido. Nenhum aviso novo.</p>';
  }
  const bubbles = () => { k('bbs').innerHTML = chat.m.map(x => typeof x === 'string' ? '<span>' + esc(x) + '</span>' : '<span class="me">' + esc(x[0]) + '</span>').join(''); k('bbs').scrollTop = 1e5; };
  const openChat = (x) => { chat = x; k('avl').hidden = true; k('avc').hidden = false; k('avw').textContent = x.n; k('avi').textContent = x.n[0]; k('avi').style.background = x.c; bubbles(); };
  const closeChat = () => { chat = null; k('avl').hidden = false; k('avc').hidden = true; drawNotes(); };
  act.avback = closeChat;
  act.avclear = () => { const old = notes; notes = []; drawNotes(); toast('Avisos limpos.', () => { notes = old; drawNotes(); }); };
  k('avs').addEventListener('click', (e) => {
   const d = e.target.closest('[data-del]'), o = e.target.closest('[data-op]');
   if (d) { const old = notes; notes = notes.filter((_, i) => i !== +d.dataset.del); drawNotes(); toast('Aviso dispensado.', () => { notes = old; drawNotes(); }); }
   else if (o) { const x = notes[+o.dataset.op]; if (x.wa) openChat(x); else toast('No app, abre o ' + x.app + '.'); }
  });
  q('[data-p=avisos] form').addEventListener('submit', (e) => {
   e.preventDefault(); const v = k('wain').value.trim(), c = chat; if (!v || !c) return;
   c.m.push([v]); k('wain').value = ''; bubbles(); toast('Exemplo: nada foi enviado de verdade.');
   if (c.r) { const r = c.r; c.r = null; setTimeout(() => { c.m.push(r); if (chat === c) bubbles(); }, 1600); }
  });

  // ----- Traduzir -----
  const tr = { i: 0, en: false };
  const plain = (s) => s.toLowerCase().normalize('NFD').replace(/[^a-z0-9 ]/g, '').trim();
  function translate() {
   const v = plain(k('tin1').value), h = TR.find(x => plain(x[0]) === v), g = TR.find(x => plain(x[1]) === v);
   if (h) tr.en = false; else if (g) tr.en = true; else if (/\b(the|you|is|are|and|to|my|hello)\b/.test(v)) tr.en = true; else if (v) tr.en = false;
   k('tl1').textContent = (tr.en ? 'Inglês' : 'Português') + (v ? ' · detectado' : ''); k('tl2').textContent = tr.en ? 'Português' : 'Inglês';
   k('tout').textContent = h ? h[1] : g ? g[0] : v ? 'No app, a tradução de qualquer texto aparece aqui. Nesta demonstração, use os exemplos.' : ''; k('tout').classList.toggle('dim', !!v && !h && !g);
  }
  k('tin1').value = TR[0][0]; k('tin1').addEventListener('input', translate);
  act.trswap = () => { const h = TR.find(x => plain(x[tr.en ? 1 : 0]) === plain(k('tin1').value)); if (!h) { k('tin1').value = TR[0][tr.en ? 0 : 1]; } else k('tin1').value = h[tr.en ? 0 : 1]; translate(); };
  act.trnext = () => { tr.i = (tr.i + 1) % 3; k('tin1').value = TR[tr.i][tr.en ? 1 : 0]; translate(); };
  act.trcopy = () => { const t = k('tout').textContent; if (navigator.clipboard && t) navigator.clipboard.writeText(t).then(() => toast('Tradução copiada.'), () => toast('O navegador não deixou copiar.')); };

  // ----- Controles -----
  qa('.vs').forEach(vs => {
   const set = (v) => { v = Math.max(0, Math.min(100, Math.round(v))); vs.querySelector('.fl').style.height = v + '%'; vs.querySelector('.v').textContent = v + '%'; vs.setAttribute('aria-valuenow', v); if (vs.dataset.vs === 'br') isl.style.setProperty('--br', (.45 + v / 100 * .55 + .1).toFixed(2)); };
   const at = (e) => { const r = vs.getBoundingClientRect(); set((r.bottom - e.clientY) / r.height * 100); };
   vs.addEventListener('pointerdown', (e) => { vs.setPointerCapture(e.pointerId); at(e); });
   vs.addEventListener('pointermove', (e) => { if (vs.hasPointerCapture(e.pointerId)) at(e); });
   vs.addEventListener('keydown', (e) => { const d = { ArrowUp: 5, ArrowRight: 5, ArrowDown: -5, ArrowLeft: -5 }[e.key]; if (d) { set(+vs.getAttribute('aria-valuenow') + d); e.preventDefault(); } });
  });
  qa('[data-tg]').forEach(b => { b.setAttribute('aria-pressed', b.classList.contains('on')); b.addEventListener('click', () => { const [on, off] = b.dataset.tg.split('|'), s = b.querySelector('small'), now = s.textContent !== on; s.textContent = now ? on : off; b.classList.toggle('on', now); b.setAttribute('aria-pressed', now); }); });
  segH.en = (v) => toast(v === 'eco' ? 'Economia de energia ligada.' : v === 'des' ? 'Melhor desempenho ligado.' : 'Modo equilibrado.');

  // ----- Sistema (números inventados que se mexem) -----
  const cores = [12, 34, 22, 48, 21, 16, 63, 28, 36, 13, 42, 21, 52, 22, 74, 23];
  k('cores').innerHTML = cores.map(() => '<div><span><i></i></span><small></small></div>').join('');
  const cards = [['CPU', '#4ADE80'], ['GPU', '#60A5FA'], ['Memória', '#4ADE80'], ['Paginação', '#4ADE80'], ['Armazenamento', '#4ADE80'], ['Disco', '#4ADE80'], ['Rede', '#4ADE80'], ['Bateria', '#4ADE80']];
  k('syg').innerHTML = cards.map(c => '<div><span class="dim">' + c[0] + '</span><b class="mono"></b><i class="mb"><u style="background:' + c[1] + '"></u></i><small></small></div>').join('');
  const wob = (v, a, lo, hi) => Math.max(lo, Math.min(hi, v + (Math.random() - .5) * a));
  const sy = { gpu: 28, mem: 60, dk: 1.8, net: 2.4 };
  function drawSys(live) {
   if (live) { cores.forEach((v, i) => { cores[i] = wob(v, 26, 4, 92); }); sy.gpu = wob(sy.gpu, 10, 8, 60); sy.mem = wob(sy.mem, 1.4, 55, 66); sy.dk = wob(sy.dk, 1.6, .2, 9); sy.net = wob(sy.net, 1.8, .1, 9); }
   [...k('cores').children].forEach((e, i) => { e.querySelector('i').style.transform = 'scaleY(' + (cores[i] / 100).toFixed(2) + ')'; e.lastChild.textContent = Math.round(cores[i]); });
   const u = Math.round(cores.reduce((a, b) => a + b, 0) / 16), us = Math.round(u * .73), n = (v) => v.toFixed(1).replace('.', ',');
   k('sysum').textContent = '16 lógicos · ' + us + '% usuário · ' + (u - us) + '% sistema';
   const v = [[u + '%', u, us + '% usuário'], [Math.round(sy.gpu) + '%', sy.gpu, 'Placa de vídeo'], [Math.round(sy.mem) + '%', sy.mem, n(sy.mem * .16) + ' GB de 16 GB'], ['310 MB', 12, 'Pressão: normal'], ['34%', 34, '312 GB livres'], [n(sy.dk) + ' MB/s', sy.dk * 10, 'Leitura e gravação'], [n(sy.net) + ' MB/s', sy.net * 10, 'Wi-Fi'], ['82%', 82, 'Carregando']];
   [...k('syg').children].forEach((e, i) => { e.children[1].textContent = v[i][0]; e.querySelector('u').style.transform = 'scaleX(' + Math.min(1, v[i][1] / 100).toFixed(3) + ')'; e.lastChild.textContent = v[i][2]; });
  }

  // ----- Tarefas ----- (d: dia de dezembro; p: 1 alta, 0 normal, -1 baixa)
  let tasks = [{ t: 'Enviar o relatório do mês', p: 1, d: 23, h: '18:00' }, { t: 'Revisar a apresentação', p: 0, d: 24 }, { t: 'Renovar o seguro do carro', p: 0, d: 26 }, { t: 'Ligar para o dentista', p: 0 }, { t: 'Comprar ração', p: 0, f: 1 }, { t: 'Pagar o condomínio', p: 0, f: 1 }, { t: 'Regar as plantas', p: -1, f: 1 }];
  const vw = { sec: 'todas', chip: 'todas', day: 0, add: false };
  const SW = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];
  const when = (x) => { const w = x.d ? (x.d === 23 ? 'Hoje' : x.d === 24 ? 'Amanhã' : x.d < 23 ? 'Atrasada' : SW[(x.d + 1) % 7] + ', ' + x.d) + (x.h ? ' às ' + x.h : '') : ''; return [x.p > 0 ? 'Alta' : x.p < 0 ? 'Baixa' : '', w].filter(Boolean).join(' · ') || 'Sem data'; };
  const CH = { hoje: ['Hoje', x => x.d === 23], atrasadas: ['Atrasadas', x => x.d && x.d < 23], proximas: ['Próximas', x => x.d > 23], sem: ['Sem data', x => !x.d], todas: ['Todas', () => true] };
  const SC = { todas: ['Todas', 'task', x => !x.x], pend: ['Pendentes', 'circ', x => !x.x && !x.f], feitas: ['Feitas', 'chk', x => !x.x && x.f], lixo: ['Lixeira', 'trash', x => x.x] };
  function drawTasks() {
   const all = tasks.filter(x => !x.x), pend = all.filter(x => !x.f), pc = all.length ? Math.round((all.length - pend.length) / all.length * 100) : 0;
   k('tring').setAttribute('stroke-dasharray', pc + ' 100'); k('tpct').textContent = pc + '%'; k('tcount').textContent = pend.length ? pend.length + (pend.length > 1 ? ' pendentes' : ' pendente') : 'Tudo feito!';
   const ord = (a, b) => (!!a.f - !!b.f) || (b.p - a.p) || ((a.d || 99) - (b.d || 99));
   k('pend').textContent = pend.length; const top = pend.slice().sort(ord)[0]; k('ptop').textContent = top ? top.t : 'Tudo feito!';
   k('wk').innerHTML = [20, 21, 22, 23, 24, 25, 26].map((d, i) => '<button data-d="' + d + '" class="' + (d === 23 ? 'now ' : '') + (vw.day === d ? 'sel' : '') + '" aria-pressed="' + (vw.day === d) + '" aria-label="Tarefas do dia ' + d + '">' + 'DSTQQSS'[i] + '<b>' + d + '</b>' + (pend.some(x => x.d === d) ? '<i></i>' : '') + '</button>').join('');
   k('tks').innerHTML = Object.keys(SC).map(s => { const n = tasks.filter(SC[s][2]).length; return '<button data-s="' + s + '" class="' + (vw.sec === s ? 'on' : '') + '" aria-pressed="' + (vw.sec === s) + '">' + use(SC[s][1]) + '<span>' + SC[s][0] + '<small>' + n + (n === 1 ? ' item' : ' itens') + '</small></span></button>'; }).join('');
   const base = tasks.filter(SC[vw.sec][2]);
   k('tkc').innerHTML = Object.keys(CH).map(c => { const n = base.filter(CH[c][1]).length; return '<button data-c="' + c + '" class="c2' + (!vw.day && vw.chip === c ? ' pri' : '') + '" aria-pressed="' + (!vw.day && vw.chip === c) + '">' + CH[c][0] + (n ? ' <span>' + n + '</span>' : '') + '</button>'; }).join('');
   k('tkc').hidden = vw.add; k('tin').hidden = !vw.add;
   const l = base.filter(vw.day ? x => x.d === vw.day : CH[vw.chip][1]).sort(ord);
   k('trs').innerHTML = l.length ? l.map(x => { const i = tasks.indexOf(x); return '<div class="trow' + (x.f ? ' done' : '') + (x.n ? ' fresh' : '') + '"><button class="dot p' + x.p + '" data-pr="' + i + '" aria-label="Prioridade: ' + (x.p > 0 ? 'alta' : x.p < 0 ? 'baixa' : 'normal') + '. Clique para mudar" title="Mudar a prioridade"><i></i></button><span><b>' + esc(x.t) + '</b><small>' + when(x) + '</small></span>' + (x.x ? '<button class="c2" data-rs="' + i + '">Restaurar</button>' : '<button class="ck" data-ok="' + i + '" aria-pressed="' + !!x.f + '" aria-label="' + (x.f ? 'Desmarcar ' : 'Concluir ') + esc(x.t) + '" title="' + (x.f ? 'Desmarcar' : 'Concluir') + '">' + use('chk') + '</button><button class="rb" data-rm="' + i + '" aria-label="Apagar ' + esc(x.t) + '" title="Apagar">' + use('trash') + '</button>') + '</div>'; }).join('') : '<p class="empty">Nada por aqui.</p>';
   tasks.forEach(x => { x.n = 0; });
  }
  function addTask(v) {
   const x = { p: 0, n: 1 };
   v = v.trim().replace(/[\s,]+(urgente|importante|sem pressa)\.?$/i, (_, w) => { x.p = /pressa/i.test(w) ? -1 : 1; return ''; });
   v = v.replace(/[\s,]+(?:até|para|prazo)?\s*(hoje|amanhã|domingo|segunda|terça|quarta|quinta|sexta|sábado)(?:-feira)?$/i, (_, w) => { w = w.toLowerCase(); const i = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'].indexOf(w); x.d = w === 'hoje' ? 23 : w === 'amanhã' ? 24 : 23 + ((i - 3 + 7) % 7 || 7); return ''; });
   v = v.replace(/[\s,]+(urgente|importante)$/i, () => { x.p = 1; return ''; });
   x.t = v.charAt(0).toUpperCase() + v.slice(1); tasks.unshift(x); drawTasks(); return x;
  }
  act.tnew = () => { if (isl.dataset.t !== 'tarefas') show('tarefas'); vw.add = true; drawTasks(); k('tin').focus({ preventScroll: true }); };
  k('tin').addEventListener('keydown', (e) => {
   if (e.key === 'Escape') { e.target.value = ''; vw.add = false; drawTasks(); }
   if (e.key === 'Enter' && e.target.value.trim()) { vw.sec = 'todas'; vw.chip = 'todas'; vw.day = 0; const x = addTask(e.target.value); e.target.value = ''; k('trs').scrollTop = 0; toast('Guardada: ' + when(x) + '.'); }
  });
  k('tin').addEventListener('blur', () => { if (!k('tin').value) setTimeout(() => { if (document.activeElement !== k('tin')) { vw.add = false; drawTasks(); } }, 150); });
  q('[data-p=tarefas]').addEventListener('click', (e) => {
   const f = (n) => { const b = e.target.closest('[data-' + n + ']'); return b ? b.dataset[n] : null; }; let v;
   if ((v = f('d'))) vw.day = vw.day === +v ? 0 : +v;
   else if ((v = f('s'))) { vw.sec = v; vw.day = 0; vw.chip = 'todas'; }
   else if ((v = f('c'))) { vw.chip = v; vw.day = 0; }
   else if ((v = f('pr'))) { const x = tasks[v]; x.p = x.p === 0 ? 1 : x.p === 1 ? -1 : 0; }
   else if ((v = f('ok'))) { const x = tasks[v]; x.f = x.f ? 0 : 1; if (x.f) toast('Feita: ' + x.t, () => { x.f = 0; drawTasks(); }); }
   else if ((v = f('rm'))) { const x = tasks[v]; x.x = 1; toast('Foi para a lixeira.', () => { x.x = 0; drawTasks(); }); }
   else if ((v = f('rs'))) tasks[v].x = 0;
   else return;
   const a = document.activeElement, sel = a && isl.contains(a) ? ['d', 's', 'c', 'pr', 'ok', 'rm'].map(n => a.dataset[n] !== undefined ? '[data-' + n + '="' + a.dataset[n] + '"]' : '').join('') : '';
   drawTasks(); if (sel) { const b = q('.tk ' + sel); if (b) b.focus({ preventScroll: true }); }
  });

  // ----- Saúde -----
  const hab = [['Ler', 1, 2, '#60A5FA'], ['Levantar', 5, 8, '#4ADE80'], ['Meditar', 1, 1, '#B6A0FF']];
  let water = 14, seat = 32; // doses de 80 ml; meta de 25 doses = 2 L
  function drawHealth() {
   k('sat').textContent = 'Sentado há ' + seat + ' min';
   k('rings').innerHTML = hab.map((h, i) => { const r = 44 - i * 11.5; return '<circle cx="50" cy="50" r="' + r + '" stroke="' + h[3] + '" stroke-opacity=".2"/><circle cx="50" cy="50" r="' + r + '" stroke="' + h[3] + '" pathLength="100" stroke-dasharray="' + Math.min(100, h[1] / h[2] * 100) + ' 100" transform="rotate(-90 50 50)" stroke-linecap="' + (h[1] ? 'round' : 'butt') + '"' + (h[1] ? '' : ' opacity="0"') + '/>'; }).join('');
   k('hbs').innerHTML = hab.map((h, i) => '<div><i style="background:' + h[3] + '"></i><b>' + h[0] + '</b><small class="mono">' + h[1] + '/' + h[2] + '</small><button class="rb" data-hm="' + i + '" aria-label="Tirar 1 de ' + h[0] + '">−</button><button class="rb" data-hp="' + i + '" aria-label="Somar 1 em ' + h[0] + '">' + (h[1] >= h[2] ? use('chk') : '+') + '</button></div>').join('');
   const wl = water * .08; k('wl').textContent = wl.toFixed(1).replace('.', ',') + ' L'; k('wv').style.transform = 'translateY(' + (100 - Math.min(1, water / 25) * 92) + '%)';
   k('goals').textContent = (hab.filter(h => h[1] >= h[2]).length + (water >= 25 ? 1 : 0)) + '/4';
  }
  const party = (n) => { toast('Meta de ' + n + ' batida!'); face.src = 'img/festa.png'; clearTimeout(faceT); faceT = setTimeout(mood, 2600); };
  act.water = () => { water = Math.min(40, water + 1); drawHealth(); if (water === 25) party('água'); };
  act.unwater = () => { water = Math.max(0, water - 1); drawHealth(); };
  k('hbs').addEventListener('click', (e) => { const p = e.target.closest('[data-hp]'), m = e.target.closest('[data-hm]'); if (!p && !m) return; const i = +(p ? p.dataset.hp : m.dataset.hm), h = hab[i]; h[1] = Math.max(0, h[1] + (p ? 1 : -1)); drawHealth(); q(p ? '[data-hp="' + i + '"]' : '[data-hm="' + i + '"]').focus({ preventScroll: true }); if (p && h[1] === h[2]) party(h[0].toLowerCase()); });
  let brk = null;
  function startBreak(id) { brk = { id, at: 0 }; k('sd').hidden = true; k('bk').hidden = false; drawBreak(); mood(); }
  function endBreak() { if (!brk) return; brk = null; k('sd').hidden = false; k('bk').hidden = true; mood(); }
  function drawBreak() {
   const [tot, nm, st] = BREAKS[brk.id], cyc = st.reduce((a, s) => a + s[2], 0); let t = brk.at % cyc, i = 0;
   while (t >= st[i][2]) { t -= st[i][2]; i++; }
   k('binfo').textContent = nm + ' · faltam ' + (tot - brk.at >= 60 && brk.id !== 'respirar' ? ms(tot - brk.at) : tot - brk.at + ' s'); if (k('bt1').textContent !== st[i][0]) k('bt1').textContent = st[i][0]; k('bt2').textContent = st[i][1];
   k('bnum').textContent = brk.id === 'respirar' ? t + 1 : ms(tot - brk.at); k('bring').setAttribute('stroke-dasharray', ((tot - brk.at) / tot * 100).toFixed(1) + ' 100');
   k('borb').style.transform = 'scale(' + (brk.id === 'respirar' ? [1, 1, .62, .62][i] : .8) + ')';
  }
  act.bend = endBreak;
  qa('[data-br]').forEach(b => b.addEventListener('click', () => startBreak(b.dataset.br)));

  // um relógio só, parado quando a ilha não está à vista
  setInterval(() => {
   if (focus.run) { focus.left = Math.max(0, focus.left - 1); if (!focus.left) { focus.run = false; focus.left = focus.total; toast('Fim do ' + MODES[focus.m][0].toLowerCase() + '. Hora de uma pausa!'); } drawFocus(); }
   if (brk) { brk.at++; if (brk.at >= BREAKS[brk.id][0]) { const id = brk.id; endBreak(); seat = 0; if (id === 'levantar' || id === 'alongar') hab[1][1]++; drawHealth(); toast('Pausa feita. Bom trabalho!'); } else drawBreak(); }
   if (!vis || document.hidden) return;
   if (music.play && music.src === 'sp') { music.pos++; if (music.pos >= SONGS[music.i][2]) step(1); else drawPos(); }
   if (isl.dataset.t === 'sistema' && !RM) drawSys(true);
  }, 1000);
  if ('IntersectionObserver' in window) new IntersectionObserver((es) => { vis = es[es.length - 1].isIntersecting; isl.classList.toggle('off', !vis); }).observe(isl);

  drawFocusLists(); drawFocus(); drawMusic(); drawNotes(); translate(); drawSys(); drawTasks(); drawHealth();
  const place = () => { moveInd(tabs.find(x => x.getAttribute('aria-selected') === 'true')); qa('.seg').forEach(placeSeg); };
  show('inicio', null, true);
  new ResizeObserver(place).observe(isl);
  if (document.fonts) document.fonts.ready.then(place);
  return api;
 }

 // cabe no lugar: no computador a ilha tem sempre 720 px e é reduzida ou ampliada
 const fit = (slot, max) => { const f = () => slot.style.setProperty('--s', Math.min(max, slot.clientWidth / 720).toFixed(4)); new ResizeObserver(f).observe(slot); f(); };
 window.DuduIlha = {};
 document.querySelectorAll('[data-isl]').forEach(slot => { const host = slot.parentElement; host.classList.add('viva'); window.DuduIlha[slot.dataset.isl] = make(slot); fit(host, +host.dataset.max || 1); });
})();
