document.addEventListener('DOMContentLoaded', () => {
    const startBtn = document.getElementById('startBtn');
    const setupDiv = document.getElementById('setup');
    const quizContainer = document.getElementById('quiz-container');
    const quizDiv = document.getElementById('quiz');

    let indiceAtual = 0;
    let universoAtual = "onePiece";
    
    // Créditos de poderes (5 para cada ajudante)
    let poderes = { luffy: 5, goku: 5, naruto: 5, toriko: 5 };

    const infoAjudantes = {
        luffy: { img: 'assets/luffy.png', fx: 'gomu-gomu', txt: 'GOMU GOMU NO!' },
        goku: { img: 'assets/goku.png', fx: 'kamehameha', txt: '' },
        naruto: { img: 'assets/naruto.png', fx: 'rasengan', txt: '' },
        toriko: { img: 'assets/toriko.png', fx: 'kaki-slash', txt: '' }
    };

    const bancosDeDados = {
        onePiece: {
            titulo: "ONE PIECE", fundo: "assets/fundo.png",
            perguntas: [
                { q: "Qual o motivo de Luffy invadir Impel Down?", opts: ["Resgatar Nico Robin", "Salvar Portgas D. Ace", "Roubar tesouro"], correct: "Salvar Portgas D. Ace", img: "assets/ace.png" },
                { q: "O que torna a Akuma no Mi de Luffy especial?", opts: ["Fogo", "Hito Hito no Mi, modelo Nika", "Gelo"], correct: "Hito Hito no Mi, modelo Nika", img: "assets/nika.png" },
                { q: "Primeiro membro a entrar na tripulação?", opts: ["Nami", "Zoro", "Usopp"], correct: "Zoro", img: "assets/zoro.png" },
                { q: "Ilha onde Luffy treinou por 2 anos?", opts: ["Punk Hazard", "Dressrosa", "Rusukaina"], correct: "Rusukaina", img: "assets/rusukaina.png" },
                { q: "Quem derrotou Crocodile em Alabasta?", opts: ["Zoro", "Luffy", "Smoker"], correct: "Luffy", img: "assets/crocodile.png" },
                { q: "Qual é o sonho de Sanji?", opts: ["Espadachim", "Encontrar o All Blue", "Rei dos piratas"], correct: "Encontrar o All Blue", img: "assets/allblue.png" },
                { q: "Quem é o verdadeiro pai de Luffy?", opts: ["Shanks", "Monkey D. Dragon", "Garp"], correct: "Monkey D. Dragon", img: "assets/dragon.png" },
                { q: "Primeiro Shichibukai derrotado por Luffy?", opts: ["Doflamingo", "Crocodile", "Mihawk"], correct: "Crocodile", img: "assets/shichibukai.png" },
                { q: "Quem treinou Luffy no timeskip?", opts: ["Shanks", "Rayleigh", "Garp"], correct: "Rayleigh", img: "assets/rayleigh.png" },
                { q: "Nome do navio atual dos Chapéus de Palha?", opts: ["Going Merry", "Thousand Sunny", "Red Force"], correct: "Thousand Sunny", img: "assets/sunny.png" },
                { q: "Quem cortou o braço de Shanks?", opts: ["Barba Branca", "Um rei dos mares", "Mihawk"], correct: "Um rei dos mares", img: "assets/shanks-arm.png" },
                { q: "Técnica famosa de Zoro com 3 espadas?", opts: ["Getsuga", "Santoryu", "Rasengan"], correct: "Santoryu", img: "assets/santoryu.png" },
                { q: "Quem é o irmão de Luffy além de Ace?", opts: ["Law", "Sabo", "Kid"], correct: "Sabo", img: "assets/sabo.png" },
                { q: "Arco onde Luffy enfrentou Katakuri?", opts: ["Wano", "Whole Cake Island", "Dressrosa"], correct: "Whole Cake Island", img: "assets/katakuri.png" },
                { q: "O que significa o “D.” no nome de Luffy?", opts: ["Nobreza", "Mistério não revelado", "Clã comum"], correct: "Mistério não revelado", img: "assets/will-of-d.png" },
                { q: "Primeiro grande inimigo no East Blue?", opts: ["Buggy", "Arlong", "Don Krieg"], correct: "Buggy", img: "assets/buggy.png" },
                { q: "Quem é o “Deus” em Skypiea?", opts: ["Eneru", "Gan Fall", "Wyper"], correct: "Eneru", img: "assets/eneru.png" },
                { q: "Qual é o poder da fruta do Law?", opts: ["Sombras", "Criar uma “Room”", "Fogo"], correct: "Criar uma “Room”", img: "assets/law-room.png" },
                { q: "Quem declarou guerra em Enies Lobby?", opts: ["Zoro", "Toda a tripulação", "Robin"], correct: "Toda a tripulação", img: "assets/enies-lobby.png" },
                { q: "Primeiro Yonkou enfrentado diretamente?", opts: ["Shanks", "Big Mom", "Kaido"], correct: "Kaido", img: "assets/kaido.png" }
            ]
        },
        dragonBall: {
            titulo: "DRAGON BALL Z", fundo: "assets/fundo_dbz.png",
            perguntas: [
                { q: "Quem derrotou Freeza pela primeira vez?", opts: ["Vegeta", "Goku", "Gohan"], correct: "Goku", img: "assets/dbz1.png" },
                { q: "Qual o nível de poder de Goku em Namekusei?", opts: ["90.000", "120.000", "180.000"], correct: "90.000", img: "assets/dbz2.png" },
                { q: "Quem matou Kuririn em Namekusei?", opts: ["Vegeta", "Freeza", "Dodoria"], correct: "Freeza", img: "assets/dbz3.png" },
                { q: "Qual transformação Goku usa contra Majin Boo?", opts: ["SSJ2", "SSJ3", "SSJ Blue"], correct: "SSJ3", img: "assets/dbz4.png" },
                { q: "Quem treinou Gohan na saga Saiyajin?", opts: ["Goku", "Piccolo", "Vegeta"], correct: "Piccolo", img: "assets/dbz5.png" },
                { q: "Quem criou os Androides?", opts: ["Dr. Gero", "Bulma", "Freeza"], correct: "Dr. Gero", img: "assets/dbz6.png" },
                { q: "Qual androide se torna esposa de Kuririn?", opts: ["16", "17", "18"], correct: "18", img: "assets/dbz7.png" },
                { q: "Quem absorve os androides para forma perfeita?", opts: ["Majin Boo", "Cell", "Dabura"], correct: "Cell", img: "assets/dbz8.png" },
                { q: "Quem derrota Cell?", opts: ["Goku", "Vegeta", "Gohan"], correct: "Gohan", img: "assets/dbz9.png" },
                { q: "Qual técnica Goku aprende com Sr. Kaio?", opts: ["Kamehameha", "Kaioken", "Masenko"], correct: "Kaioken", img: "assets/dbz10.png" },
                { q: "Quem mata Raditz?", opts: ["Goku sozinho", "Piccolo", "Goku e Piccolo"], correct: "Goku e Piccolo", img: "assets/dbz11.png" },
                { q: "Qual é o nome do pai de Goku?", opts: ["Bardock", "Vegeta", "Nappa"], correct: "Bardock", img: "assets/dbz12.png" },
                { q: "Quem foi o primeiro Super Saiyajin?", opts: ["Goku", "Vegeta", "Yamoshi (lenda)"], correct: "Goku", img: "assets/dbz13.png" },
                { q: "Quem destrói o Planeta Vegeta?", opts: ["Cell", "Freeza", "Bills"], correct: "Freeza", img: "assets/dbz14.png" },
                { q: "Quem ensina fusão para Goten e Trunks?", opts: ["Goku", "Piccolo", "Vegeta"], correct: "Goku", img: "assets/dbz15.png" },
                { q: "Qual o nome da fusão de Goten e Trunks?", opts: ["Gogeta", "Vegito", "Gotenks"], correct: "Gotenks", img: "assets/dbz16.png" },
                { q: "Quem vira Majin?", opts: ["Goku", "Vegeta", "Gohan"], correct: "Vegeta", img: "assets/dbz17.png" },
                { q: "Quem derrota Majin Boo definitivamente?", opts: ["Vegeta", "Gohan", "Goku"], correct: "Goku", img: "assets/dbz18.png" },
                { q: "Qual é a técnica final contra Boo?", opts: ["Kamehameha", "Genki Dama", "Final Flash"], correct: "Genki Dama", img: "assets/dbz19.png" },
                { q: "Quem revive várias vezes na saga?", opts: ["Goku", "Kuririn", "Ambos"], correct: "Ambos", img: "assets/dbz20.png" }
            ]
        },
        naruto: {
            titulo: "NARUTO", fundo: "assets/fundo_naruto.png",
            perguntas: [
                { q: "Quem selou a Kurama em Naruto?", opts: ["Jiraiya", "Minato Namikaze", "Hiruzen"], correct: "Minato Namikaze", img: "assets/naruto1.png" },
                { q: "Qual é o time 7?", opts: ["Naruto, Sasuke, Sakura", "Naruto, Shikamaru", "Sasuke, Neji"], correct: "Naruto, Sasuke, Sakura", img: "assets/naruto2.png" },
                { q: "Quem matou o clã Uchiha?", opts: ["Sasuke", "Itachi Uchiha", "Madara"], correct: "Itachi Uchiha", img: "assets/naruto3.png" },
                { q: "Quem treinou Naruto no modo sábio?", opts: ["Kakashi", "Jiraiya", "Sapos do Monte Myoboku"], correct: "Sapos do Monte Myoboku", img: "assets/naruto4.png" },
                { q: "Qual bijuu Naruto possui?", opts: ["8 caudas", "9 caudas", "10 caudas"], correct: "9 caudas", img: "assets/naruto5.png" },
                { q: "Quem é o sexto Hokage?", opts: ["Kakashi", "Naruto", "Tsunade"], correct: "Kakashi", img: "assets/naruto6.png" },
                { q: "Quem liderava o Time 7?", opts: ["Jiraiya", "Kakashi", "Asuma"], correct: "Kakashi", img: "assets/naruto7.png" },
                { q: "Quem é o rival principal de Naruto?", opts: ["Neji", "Sasuke", "Lee"], correct: "Sasuke", img: "assets/naruto8.png" },
                { q: "Quem reviveu os Hokages na guerra?", opts: ["Orochimaru", "Kabuto", "Madara"], correct: "Orochimaru", img: "assets/naruto9.png" },
                { q: "Quem controla o Rinnegan na guerra?", opts: ["Naruto", "Sasuke", "Ambos"], correct: "Ambos", img: "assets/naruto10.png" },
                { q: "Quem manipulava a Akatsuki?", opts: ["Nagato", "Obito", "Zetsu Negro"], correct: "Zetsu Negro", img: "assets/naruto11.png" },
                { q: "Quem foi o primeiro Hokage?", opts: ["Tobirama", "Hashirama", "Hiruzen"], correct: "Hashirama", img: "assets/naruto12.png" },
                { q: "Quem é o irmão de Itachi?", opts: ["Madara", "Sasuke", "Shisui"], correct: "Sasuke", img: "assets/naruto13.png" },
                { q: "Quem usa o Susanoo completo?", opts: ["Sasuke", "Itachi", "Ambos"], correct: "Ambos", img: "assets/naruto14.png" },
                { q: "Quem derrota Pain?", opts: ["Kakashi", "Naruto", "Jiraiya"], correct: "Naruto", img: "assets/naruto15.png" },
                { q: "Quem treinou Sasuke?", opts: ["Kakashi", "Orochimaru", "Itachi"], correct: "Orochimaru", img: "assets/naruto16.png" },
                { q: "Qual clã usa Byakugan?", opts: ["Uchiha", "Hyuga", "Senju"], correct: "Hyuga", img: "assets/naruto17.png" },
                { q: "Quem é o Jinchuuriki do 1 cauda?", opts: ["Gaara", "Naruto", "Killer Bee"], correct: "Gaara", img: "assets/naruto18.png" },
                { q: "Quem luta contra Madara primeiro na guerra?", opts: ["Naruto", "Aliança Shinobi", "Kages"], correct: "Aliança Shinobi", img: "assets/naruto19.png" },
                { q: "Quem vira Hokage no final?", opts: ["Kakashi", "Naruto", "Sasuke"], correct: "Naruto", img: "assets/naruto20.png" }
            ]
        },
        toriko: {
            titulo: "TORIKO", fundo: "assets/fundo_toriko.png",
            perguntas: [
                { q: "Qual o objetivo de Toriko?", opts: ["Ser mais forte", "Criar menu completo", "Dominar mundo"], correct: "Criar menu completo", img: "assets/toriko1.png" },
                { q: "Quem é parceiro de Toriko?", opts: ["Komatsu", "Zebra", "Sunny"], correct: "Komatsu", img: "assets/toriko2.png" },
                { q: "O que é Bishokuya?", opts: ["Caçador gourmet", "Chef", "Cientista"], correct: "Caçador gourmet", img: "assets/toriko3.png" },
                { q: "O que é Menu Completo?", opts: ["Lista de golpes", "Ingredientes perfeitos", "Ranking"], correct: "Ingredientes perfeitos", img: "assets/toriko4.png" },
                { q: "Quem são os 4 Reis Celestiais?", opts: ["Toriko, Coco, Sunny, Zebra", "Toriko, Komatsu", "Zebra, Midora"], correct: "Toriko, Coco, Sunny, Zebra", img: "assets/toriko5.png" },
                { q: "Quem usa veneno?", opts: ["Zebra", "Coco", "Sunny"], correct: "Coco", img: "assets/toriko6.png" },
                { q: "Quem usa cabelo como arma?", opts: ["Sunny", "Zebra", "Toriko"], correct: "Sunny", img: "assets/toriko7.png" },
                { q: "Organização vilã principal?", opts: ["IGO", "Gourmet Corp", "Bishokukai"], correct: "Gourmet Corp", img: "assets/toriko8.png" },
                { q: "O que é Mundo Gourmet?", opts: ["Segunda dimensão", "Área perigosa", "Planeta diferente"], correct: "Área perigosa", img: "assets/toriko9.png" },
                { q: "Quem lidera Gourmet Corp?", opts: ["Midora", "Ichiryu", "Jiro"], correct: "Midora", img: "assets/toriko10.png" },
                { q: "Quem é presidente da IGO?", opts: ["Ichiryu", "Midora", "Toriko"], correct: "Ichiryu", img: "assets/toriko11.png" },
                { q: "Qual habilidade de Zebra?", opts: ["Som destrutivo", "Veneno", "Velocidade"], correct: "Som destrutivo", img: "assets/toriko12.png" },
                { q: "Quem é o chef lendário?", opts: ["Acacia", "Toriko", "Komatsu"], correct: "Acacia", img: "assets/toriko13.png" },
                { q: "Qual ingrediente final lendário?", opts: ["GOD", "MEAT", "AIR"], correct: "GOD", img: "assets/toriko14.png" },
                { q: "Quem é pai espiritual de Toriko?", opts: ["Ichiryu", "Acacia", "Jiro"], correct: "Acacia", img: "assets/toriko15.png" },
                { q: "Quem usa golpes de fome?", opts: ["Toriko", "Zebra", "Sunny"], correct: "Toriko", img: "assets/toriko16.png" },
                { q: "O mundo é dividido em:", opts: ["2 partes", "3 partes", "4 partes"], correct: "2 partes", img: "assets/toriko17.png" },
                { q: "Komatsu é:", opts: ["Lutador", "Chef", "Cientista"], correct: "Chef", img: "assets/toriko18.png" },
                { q: "Quem representa força bruta?", opts: ["Zebra", "Coco", "Sunny"], correct: "Zebra", img: "assets/toriko19.png" },
                { q: "Objetivo final dos personagens?", opts: ["Poder", "Dinheiro", "Experiência suprema"], correct: "Experiência suprema", img: "assets/toriko20.png" }
            ]
        }
    };

    function criarMenuPoderes() {
        const dock = document.createElement('div');
        dock.className = 'powers-dock';
        dock.id = 'powersDock';
        
        dock.innerHTML = `
            <div class="main-power-btn" onclick="document.getElementById('powersDock').classList.toggle('active')">⚡</div>
            <div class="powers-list">
                <div class="power-item" onclick="usarAjudante('luffy')"><img src="assets/luffy.png"><span id="c-luffy">x5</span></div>
                <div class="power-item" onclick="usarAjudante('goku')"><img src="assets/goku.png"><span id="c-goku">x5</span></div>
                <div class="power-item" onclick="usarAjudante('naruto')"><img src="assets/naruto.png"><span id="c-naruto">x5</span></div>
                <div class="power-item" onclick="usarAjudante('toriko')"><img src="assets/toriko.png"><span id="c-toriko">x5</span></div>
            </div>`;
        document.body.appendChild(dock);
    }

    window.usarAjudante = function(heroi) {
        if (poderes[heroi] > 0) {
            poderes[heroi]--;
            document.getElementById(`c-${heroi}`).innerText = `x${poderes[heroi]}`;
            document.getElementById('powersDock').classList.remove('active');

            const p = bancosDeDados[universoAtual].perguntas[indiceAtual];
            const botoes = document.querySelectorAll('.opt-btn');
            
            botoes.forEach(btn => {
                if (btn.innerText.trim() === p.correct.trim()) {
                    // Adiciona o boneco e o efeito visual de luz
                    const info = infoAjudantes[heroi];
                    btn.innerHTML += `<img src="${info.img}" class="mini-helper">`;
                    
                    const fx = document.createElement('div');
                    fx.className = `attack-fx ${info.fx}`;
                    if(info.txt) fx.innerText = info.txt;
                    btn.appendChild(fx);

                    btn.classList.add('shake-target');

                    // Bloqueia cliques e pula para a próxima
                    document.querySelectorAll('.opt-btn').forEach(b => b.disabled = true);
                    setTimeout(() => { indiceAtual++; render(); }, 1800);
                }
            });
        }
    };

    window.mudarUniverso = function(novo) {
        universoAtual = novo; indiceAtual = 0;
        document.body.style.backgroundImage = `url('${bancosDeDados[novo].fundo}')`;
        render();
    };

   function render() {
    const banco = bancosDeDados[universoAtual];

    document.body.style.backgroundImage = `url('${banco.fundo}')`;

    if (indiceAtual >= banco.perguntas.length) {
        let prox = (universoAtual === 'onePiece') ? 'dragonBall' : (universoAtual === 'dragonBall' ? 'naruto' : (universoAtual === 'naruto' ? 'toriko' : 'onePiece'));
        quizDiv.innerHTML = `<h2>UNIVERSO CONCLUÍDO!</h2><br>
            <button class="opt-btn" onclick="mudarUniverso('${prox}')">IR PARA PRÓXIMO ANIME</button>`;
        return;
    }
    // ... resto da função render


        const p = banco.perguntas[indiceAtual];
        quizDiv.innerHTML = `
            <div class="quiz-header"><span>${banco.titulo}</span><span>${indiceAtual + 1}/${banco.perguntas.length}</span></div>
            <div class="question-card">
                <h2>${p.q}</h2>
                <div id="img-feedback-container" class="hidden"><img src="${p.img}" class="img-feedback"></div>
                <div class="answers">${p.opts.map(o => `<button class="opt-btn">${o}</button>`).join('')}</div>
            </div>`;

        document.querySelectorAll('.opt-btn').forEach(btn => {
            btn.onclick = () => {
                const acertou = (btn.innerText.trim() === p.correct.trim());
                document.getElementById('img-feedback-container').classList.remove('hidden');
                if (acertou) {
                    btn.classList.add('correct');
                    setTimeout(() => { indiceAtual++; render(); }, 1200);
                } else {
                    btn.classList.add('wrong');
                    setTimeout(() => { alert("ERROU! Você volta ao início."); indiceAtual = 0; render(); }, 500);
                }
            };
        });
    }


   if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js')
    .then(() => console.log("Service Worker registrado com sucesso!"))
    .catch(err => console.log("Erro ao registrar Service Worker:", err));
}


    startBtn.onclick = () => { setupDiv.classList.add('hidden'); quizContainer.classList.remove('hidden'); criarMenuPoderes(); render(); };
});