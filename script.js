document.addEventListener('DOMContentLoaded', () => {

    // --- 1. CURSOR CUSTOMIZADO ---
    const cursor = document.querySelector('.custom-cursor');
    const cursorGlow = document.querySelector('.custom-cursor-glow');
    const isMobile = window.matchMedia("(max-width: 768px)").matches;

    if (!isMobile) {
        document.addEventListener('mousemove', (e) => {
            cursor.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
            cursorGlow.style.transform = `translate3d(${e.clientX - 20}px, ${e.clientY - 20}px, 0)`;
        });

        const hoverables = document.querySelectorAll('a, button, .filter-btn');
        hoverables.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursorGlow.style.transform += ' scale(1.5)';
                cursorGlow.style.background = 'rgba(255, 106, 0, 0.1)';
                cursorGlow.style.borderColor = 'rgba(255, 255, 255, 0.5)';
            });
            el.addEventListener('mouseleave', () => {
                cursorGlow.style.background = 'transparent';
                cursorGlow.style.borderColor = 'var(--primary-orange)';
            });
        });

        document.addEventListener('mousedown', () => cursorGlow.style.transform += ' scale(0.8)');
        document.addEventListener('mouseup', () => cursorGlow.style.transform = cursorGlow.style.transform.replace(' scale(0.8)', ''));
    }

    // --- 2. CARROSSEL ---
    const track = document.querySelector('.carousel-track');
    const items = document.querySelectorAll('.carousel-item');
    const prevBtn = document.querySelector('.prev');
    const nextBtn = document.querySelector('.next');

    let index = 0;

    function updateCarousel() {
        if (track) track.style.transform = `translateX(-${index * 100}%)`;
    }

    if (nextBtn && prevBtn && items.length > 0) {
        nextBtn.addEventListener('click', () => {
            index = (index < items.length - 1) ? index + 1 : 0;
            updateCarousel();
        });

        prevBtn.addEventListener('click', () => {
            index = (index > 0) ? index - 1 : items.length - 1;
            updateCarousel();
        });
    }

    // --- 3. DADOS DO PORTFÓLIO ---
    const atividades = [
        {
            id: "ATIVIDADE-1",
            materia: "Linguagens",
            trimestre: 1,
            titulo: "A Paixão de G.H",
            descricao: "Análise multidisciplinar de A Paixão Segundo G.H., explorando a experiência da personagem. Inclui mini aula em grupo e mapa conceitual individual.",
            foto: "assets/A Paixão Segundo GH.png",
            habilidades: ["H4", "H22"],
            arquivos: ["https://canva.link/a7qpfuan2mnmnkj"],
            critica: "Achei a atividade bastante interessante e uma ótima oportunidade de desenvolver minhas habilidades de edição e leitura."
        },
        {
            id: "ATIVIDADE-2",
            materia: "Humanas",
            trimestre: 1, // Adicionei um trimestre falso aqui só para o JS não quebrar
            titulo: "Geopolítica",
            descricao: "Introdução à geopolítica com atividades interativas e pesquisa em duplas sobre um país, visando comparar diferentes realidades.",
            foto: "assets/Nova Zelândia e Japão.png",
            habilidades: ["C1", "H1", "H2", "H3", "H4", "H5"],
            arquivos: ["https://canva.link/lqoi5ccr6ps6yxy"],
            critica: "Atividade interessante que contribuiu para ampliar a compreensão sobre o mundo e desenvolver habilidades de análise e pesquisa."

        },
        {
            id: "ATIVIDADE-3",
            materia: "Humanas",
            trimestre: 1, // Adicionei um trimestre falso aqui só para o JS não quebrar
            titulo: "Imperialismo",
            descricao: "Análise histórica da Segunda Revolução Industrial e do imperialismo, com produção visual sobre a trajetória de um país colonizado.",
            foto: "assets/Imperialismo.pdf",
            habilidades: ["C2", "H8", "H10", "H12"],
            arquivos: ["https://docs.google.com/document/d/1hmtBQ3VFY3NNEGa1oBLgf5PrgcYK7Asb8Fqo9ngHk-k/edit?usp=sharing"],
            critica: "Atividade relevante que ajudou a desenvolver uma visão crítica sobre os impactos históricos e sociais da colonização."
        },
        {
            id: "ATIVIDADE-4",
            materia: "Humanas",
            trimestre: 1, // Adicionei um trimestre falso aqui só para o JS não quebrar
            titulo: "Grande Guerra",
            descricao: "Produção de um jornal de época sobre a Primeira Guerra Mundial e a Revolução Russa, com base em pesquisa histórica e perspectiva jornalística.",
            foto: "assets/GrandeGuerra.pdf",
            habilidades: ["C3", "H15", "H16", "H20", "C6", "H39"],
            arquivos: ["https://drive.google.com/file/d/1sOWJ9BT3DnYEtA_66_QcbUGTtoviuPrS/view?usp=sharing"],
            critica: "Atividade interessante que ajudou a desenvolver escrita autoral, análise crítica e compreensão de contextos geopolíticos históricos."
        },
        {
            id: "ATIVIDADE-5",
            materia: "Natureza",
            trimestre: 1, // Adicionei um trimestre falso aqui só para o JS não quebrar
            titulo: "Meme sobre evolucionismo",
            descricao: "Exploração do conceito de evolução biológica e pressões seletivas através de uma narrativa satírica sobre o progresso da espécie. ",
            foto: "assets/meme.webp",
            habilidades: ["C3 - Determinar os impactos das ações humanas nos ambientes, identificando suas causas e propondo soluções para a sua redução", "H15 - Comparar propostas de intervenção ambiental aplicando conhecimentos científicos e tecnológicos, observando os riscos e benefícios de sua implementação.", "H18 - Identificar situações de risco ambiental na cidade onde reside."],
            arquivos: ["meme.webp"],
            critica: "Conseguimos trabalhar também a abordagem da divergência entre a evolução biológica e o comportamento social, utilizando a ironia para criticar a falta de consciência ambiental sobre seleção natural e criação de meme temático."
        },
        {
            id: "ATIVIDADE-6",
            materia: "Linguagens",
            trimestre: 1, // Adicionei um trimestre falso aqui só para o JS não quebrar
            titulo: "Game literário",
            descricao: "Revisão de escolas literárias do Quinhentismo ao Simbolismo via gamificação. Produção de jogos interativos no Wordwall para sistematização colaborativa de conteúdos.",
            foto: "assets/game.png",
            habilidades: ["H15"],
            arquivos: ["https://wordwall.net/pt/resource/108146184/obras-e-autores"],
            critica: "Achei a atividade fantástica por transformar a teoria literária em uma experiência prática e tecnológica, estimulando o protagonismo estudantil."
        },
        {
            id: "ATIVIDADE-7",
            materia: "Natureza",
            trimestre: 1, // Adicionei um trimestre falso aqui só para o JS não quebrar
            titulo: "Apresentação sobre Combustíveis Fósseis",
            descricao: "Estudo comparativo entre combustíveis fósseis e renováveis. Produção de análise crítica sobre eficiência energética, geopolítica e impactos ambientais.",
            foto: "assets/apresentacao combustiveis.png",
            habilidades: ["C1 - Compreender as ciências naturais e as tecnologias como construções humanas associadas à cultura dos povos e suas visões de mundo.", "C2 - Aplicar os conceitos fundamentais e estruturas procedimentais das Ciências da Natureza na explicação de fenômenos cotidianos, bem como dominar processos e práticas da investigação científica.", "H9 - Explicar os conceitos de energia, matéria, vida e transformação para explicar fenômenos naturais e procedimentos tecnológicos.", "H11 - Empregar procedimentos e práticas de observação, levantamento de hipótese, experimentação, coleta de dados e conclusões para resolução de problemas relacionados às Ciências da Natureza.", "H1 - Interpretar informações apresentadas em diferentes linguagens usadas nas Ciências, como texto discursivo, gráficos, tabelas, relações matemáticas, diagramas ou representação simbólica."],
            arquivos: ["Impactos e responsabilidade.pdf"],
            critica: "Achei a atividade excelente por exigir uma visão técnica e social sobre um dos maiores desafios científicos da atualidade."
        },
        {
            id: "ATIVIDADE-8",
            materia: "Matematica",
            trimestre: 1, // Adicionei um trimestre falso aqui só para o JS não quebrar
            titulo: "Jogo Quebrando a Banca",
            descricao: "Desenvolver um jogo original ou atividades gamificadas utilizando os conceitos de análise combinatória e teoria das probabilidades, inspirado no filme Quebrando a Banca.",
            foto: "assets/quebrando-a-banca.jpg",
            habilidades: ["C5", "H30", "H31"],
            arquivos: ["https://jogo-mtm-probabilidade.netlify.app/", "https://docs.google.com/document/d/1foLtcWM7ugFYUdZUx8DOtdLUbz6EUV9sgHQvzVt6phQ/edit?usp=sharing"],
            critica: "Achei a atividade muito interessante e criativa, foi uma experiência extremamente positiva ter a oportunidade de misturar programação com a aula de matemática."
        },
        {
            id: "ATIVIDADE-9",
            materia: "Matematica",
            trimestre: 1, // Adicionei um trimestre falso aqui só para o JS não quebrar
            titulo: "Atividade Filme Quebrando a Banca",
            descricao: "Responde uma série de perguntas relacionadas ao filme exibido em aula, Quebrando a Banca, tendo a criatividade e a organização avaliadas pelas respostas.",
            foto: "assets/atividade-filme.jpg",
            habilidades: ["C5", "H30", "H31"],
            arquivos: ["https://docs.google.com/document/d/17Pqdxjdq_oHGY0qTbnQZl15mcoCsCY_mOR5mhHsD63o/edit?usp=sharing"],
            critica: "Achei o filme realmente incrível, uma excelente oportunidade de aprender sobre o mundo da probabilidade."
        },
        {
            id: "ATIVIDADE-10",
            materia: "Natureza",
            trimestre: 1, // Adicionei um trimestre falso aqui só para o JS não quebrar
            titulo: "Carga Elétrica e Eletroestática",
            descricao: "Elaborar um relatório completo sobre o experimento envolvendo um cano PVC e uma bolinha de alumínio, onde testamos a energia gerada pelo atrito e conceitos físicos.",
            foto: "",
            habilidades: ["C1 - Compreender as ciências naturais e as tecnologias como construções humanas associadas à cultura dos povos e suas visões de mundo", "H1 - Interpretar informações apresentadas em diferentes linguagens usadas nas Ciências, como texto discursivo, gráficos, tabelas, relações matemáticas, diagramas ou representação simbólica", "C2 - Aplicar os conceitos fundamentais e estruturas procedimentais das Ciências da Natureza na explicação de fenômenos cotidianos, bem como dominar processos e práticas da investigação científica", "H7 - Compreender os conceitos relacionados à Química nos seus diferentes ramos: Fisico-química, Química orgânica e Química Geral", "H9 - Explicar os conceitos de energia, matéria, vida e transformação para explicar fenômenos naturais e procedimentos tecnológicos", "H11 - Empregar procedimentos e práticas de observação, levantamento de hipótese, experimentação, coleta de dados e conclusões para resolução de problemas relacionados às Ciências da Natureza", "H12 - Relacionar informações para construir modelos em ciência e tecnologia."],
            arquivos: ["https://docs.google.com/document/d/1lHuCAkJwI4EcBWvXouCzc-eBfJlmG0RKJYfb8LjiNCk/edit?usp=sharing"],
            critica: "Achei o filme realmente incrível, uma excelente oportunidade de aprender sobre o mundo da probabilidade."
        },
        {
            id: "ATIVIDADE-11",
            materia: "Banco de Dados",
            trimestre: 1, // Adicionei um trimestre falso aqui só para o JS não quebrar
            titulo: "Grand Prix",
            descricao: "O Grand Prix SENAI 2026 é uma competição de inovação em que equipes criam soluções para desafios reais, desenvolvendo protótipos e pitches enquanto fortalecem habilidades, com foco em temas como tecnologia, sustentabilidade e cibersegurança.",
            foto: "assets/grandprix.png",
            habilidades: ["--"],
            arquivos: ["https://docs.google.com/presentation/d/1LXQ-HIm5X-O32Pn53PUcMacIbhH999obLoxKB07pg-0/edit?usp=sharing"],
            critica: "Achei a atividade bem legal e enriquecedora, principalmente pela troca de ideias e prática real, mas acredito que poderia ter um pouco mais de tempo para desenvolver melhor as soluções."
        },
        {
            id: "ATIVIDADE-12",
            materia: "Modelagem de Sistemas",
            trimestre: 1, // Adicionei um trimestre falso aqui só para o JS não quebrar
            titulo: "SA",
            descricao: "O VYBE é uma plataforma digital que conecta pessoas a experiências e estabelecimentos de qualidade, utilizando avaliações, engajamento e certificações para destacar os melhores lugares.",
            foto: "assets/vybe.png",
            habilidades: ["--"],
            arquivos: ["https://drive.google.com/drive/folders/1-aqlpwAhWJ8hCDIKxfDM6OfTFHXU6bs2?usp=drive_link"],
            critica: "Achei o VYBE interessante por tornar as recomendações mais confiáveis e úteis para usuários e estabelecimentos."
        },
        {
            id: "ATIVIDADE-13",
            materia: "Natureza",
            trimestre: 2, // Adicionei um trimestre falso aqui só para o JS não quebrar
            titulo: "Mural interativo",
            descricao: "Nesta atividade, participei da criação de um cartaz sobre a poluição, seus impactos ambientais e seus efeitos na saúde, destacando a importância da preservação do meio ambiente.",
            foto: "assets/mural.jpg",
            habilidades: [
                "C2 –Aplicar os conceitos fundamentais e estruturas procedimentais das Ciências da Natureza na explicação de fenômenos cotidianos, bem como dominar processos e práticas da investigação científica",
                "H11 – Empregar procedimentos e práticas de observação, coleta de dados e conclusões para resolução de problemas relacionados às Ciências da Natureza",
                "C3 – Determinar os impactos das ações humanas nos ambientes, identificando suas causas e propondo soluções para a sua redução",
                "H15 – Comparar propostas de intervenção ambiental aplicando conhecimentos científicos e tecnológicos, observando os riscos e benefícios de sua implementação",
                "H18 – Identificar situações de risco ambiental na cidade onde reside",
                "C4 - Compreender o funcionamento dos organismos vivos em geral e o ser humano em especial, considerando suas relações com o ambiente em que vivem, abordando aspectos físicos e socioculturais",
                "H23 – Formular propostas de alcance individual ou coletivo, utilizando como critérios a preservação e a promoção da saúde individual e coletiva"
            ],
            arquivos: ["https://drive.google.com/file/d/1onvzTYeCPNKC020TsbtdFEJUDEUraAbj/view?usp=sharing"],
            critica: "A atividade ajudou na conscientização sobre a poluição e a preservação do meio ambiente."
        },
        {
            id: "ATIVIDADE-14",
            materia: "Natureza",
            trimestre: 2, // Adicionei um trimestre falso aqui só para o JS não quebrar
            titulo: "CARTILHA ELETRICIDADE E O CORPO HUMANO",
            descricao: "Nesta atividade, desenvolvemos uma cartilha sobre os efeitos da eletricidade no corpo humano, seus riscos, formas de prevenção e aplicações na saúde, utilizando textos e imagens de forma simples e acessível.",
            foto: "assets/cartilha.png",
            habilidades: [
                "C1 - Compreender as ciências naturais e as tecnologias como construções humanas associadas à cultura dos povos e suas visões de mundo",
                "H3 - Inferir significado de termos técnico-científicos em textos de instrumentação ou de divulgação científica",
                "H4 - Identificar, em textos, diagramas, gráficos, imagens e tabelas, informações relevantes para compreender um fenômeno ou conceito",
                "C2 - Aplicar os conceitos fundamentais e estruturas procedimentais das Ciências da Natureza na explicação de fenômenos cotidianos, bem como dominar processos e práticas da investigação científica",
                "H12 - Relacionar informações para construir modelos em ciência e tecnologia",
                "C4 - Compreender o funcionamento dos organismos vivos em geral e o ser humano em especial, considerando suas relações com o ambiente em que vivem, abordando aspectos físicos e socioculturais",
                "H23 – Formular propostas de alcance individual ou coletivo, utilizando como critérios a preservação e a promoção da saúde individual e coletiva"
            ],
            arquivos: ["https://drive.google.com/drive/folders/15FBuCzd_8c0-BjL8YuoKNmSpsxfo19Lf?usp=sharing"],
            critica: "A atividade me ajudou a entender os riscos da eletricidade e a importância da segurança, além de melhorar minha pesquisa e trabalho em equipe."
        },
        {
            id: "ATIVIDADE-15",
            materia: "Natureza",
            trimestre: 2, // Adicionei um trimestre falso aqui só para o JS não quebrar
            titulo: "Seminário sobre Estequiometria na Indústria",
            descricao: "Nesta atividade, estudamos como a estequiometria é utilizada na produção de ácido sulfúrico e sua importância nas áreas de fertilizantes e mineração. Também analisamos seu processo de fabricação, evolução industrial e a necessidade de controlar as emissões atmosféricas.",
            foto: "assets/producao.png",
            habilidades: [
                "C2 - Aplicar os conceitos fundamentais e estruturas procedimentais das Ciências da Natureza na explicação de fenômenos cotidianos, bem como dominar processos e práticas da investigação científica",
                "H6 - Compreender os conceitos relacionados à Física em seus diferentes ramos: Astronomia, Mecânica, Acústica, Óptica, Termologia, Calorimetria, Ondulatória, Eletricidade, Magnetismo e Física Moderna e Nuclear",
                "H7 - Compreender os conceitos relacionados à Química nos seus diferentes ramos: Físico-química, Química orgânica e Química Geral",
                "H9 - Explicar os conceitos de energia, matéria, vida e transformação para explicar fenômenos naturais e procedimentos tecnológicos"
            ],
            arquivos: ["https://canva.link/jmdliqk4r1o3rie"],
            critica: "A atividade me ajudou a entender melhor a aplicação da estequiometria na indústria e sua importância na produção de ácido sulfúrico, além de ampliar meus conhecimentos sobre sustentabilidade e controle da poluição."
        },
        {
            id: "ATIVIDADE-16",
            materia: "Humanas",
            trimestre: 2, // Adicionei um trimestre falso aqui só para o JS não quebrar
            titulo: "Dossiê Histórico com Análise de Fonte Primária",
            descricao: "Nesta atividade, elaboramos um dossiê histórico sobre a Crise de 1929 e a Grande Depressão, pesquisando seu contexto, impactos e analisando uma fonte primária para compreender diferentes perspectivas do período.",
            foto: "assets/dossie.png",
            habilidades: ["--"],
            arquivos: ["https://docs.google.com/document/d/17sEgpsiB3LLpR90JmvEdeURheFPoDFl7YgSXq8zYRz4/edit?usp=sharing    "],
            critica: "A atividade foi importante para compreender melhor o contexto da Crise de 1929 e a Grande Depressão. A análise da fonte primária também ajudou a desenvolver uma visão mais crítica sobre os acontecimentos e diferentes perspectivas do período."
        },
        {
            id: "ATIVIDADE-17",
            materia: "Humanas",
            trimestre: 2, // Adicionei um trimestre falso aqui só para o JS não quebrar
            titulo: "Cinema e Totalitarismo",
            descricao: "Nesta atividade, estudamos o conceito de totalitarismo e suas principais características por meio do filme Toy Story 3, relacionando situações de poder, controle, manipulação e dominação aos conceitos trabalhados em sala.",
            foto: "assets/toystory.png",
            habilidades: [
                "H10 – Compreender as transformações no mundo do trabalho, geradas por mudanças na ordem econômica",
                "H22 – Analisar, na perspectiva humana e social, as principais características e dinâmicas dos fluxos da sociedade",
                "H26 – Comparar pontos de vista e ações práticas do indivíduo ou grupo social em diferentes contextos",
                "H27 – Analisar hipóteses e questões ambientais, sociais, econômicas, políticas e culturais, a partir de leituras e debates"
            ],
            arquivos: ["https://canva.link/t72m3qnb5j6xl2b"],
            critica: "A atividade foi importante para compreender os conceitos de totalitarismo de forma mais prática, relacionando poder, controle e dominação com situações apresentadas em Toy Story 3."
        },
        {
            id: "ATIVIDADE-18",
            materia: "Humanas",
            trimestre: 2, // Adicionei um trimestre falso aqui só para o JS não quebrar
            titulo: "Temas Contemporâneos",
            descricao: "Nesta atividade, apresentamos o tema segregacionismo legal, estudando seu contexto, características e impactos sociais. Também analisamos como essas leis contribuíram para a desigualdade e a discriminação.",
            foto: "assets/segregacionismolegal.png",
            habilidades: [
                "H30 – Analisar as lutas sociais e conquistas obtidas no que se refere às mudanças nas legislações ou nas políticas públicas",
                "H39 – Relacionar o papel das instituições sociais às soluções para problemas políticos, econômicos, sociais e ambientais no contexto da sociedade brasileira e do mundo",
                "H40 – Analisar o processo de formação das instituições sociais e políticas, compreendendo seu papel na sociedade"
            ],
            arquivos: ["https://canva.link/v5rcnr8i700dqxn"],
            critica: "A atividade foi importante para compreender como o segregacionismo legal contribuiu para a desigualdade e a discriminação, além de permitir uma reflexão crítica sobre seus impactos na sociedade."
        },
        {
            id: "ATIVIDADE-19",
            materia: "Matematica",
            trimestre: 2, // Adicionei um trimestre falso aqui só para o JS não quebrar
            titulo: "Apresentação Estatística",
            descricao: "Nesta atividade, realizamos uma apresentação estatística utilizando tabelas, gráficos e medidas estatísticas para analisar e interpretar dados com o auxílio de recursos tecnológicos.",
            foto: "assets/generomusical.png",
            habilidades: [
                "C4 - Analisar e investigar dados e informações de natureza científica e social, articulando diferentes áreas do conhecimento, compreendendo representações gráficas e uso de modelos matemáticos, realizando inferências, previsões e tendências, para tomadas de decisão",
                "H27 - Compreender informações estatísticas provenientes de naturezas distintas (social, econômica, política ou científica) e formular juízos com base nessas informações",
                "H28 - Calcular medidas de tendência central e de dispersão de um conjunto de dados para aplicá-las e analisá-las em situações diversas no contexto das ciências, das tecnologias, das atividades pessoais e profissionais",
                "H29 - Construir tabelas e gráficos com recursos tecnológicos que permitam simplificar cálculos, facilitar a leitura e a compreensão das informações, para análise da realidade"
            ],
            arquivos: ["https://canva.link/wac3xal1fzlkbfo"],
            critica: "A atividade ajudou a desenvolver a capacidade de interpretar dados e compreender melhor o uso de tabelas, gráficos e medidas estatísticas, além de mostrar como a tecnologia pode facilitar essa análise."
        },
        {
            id: "ATIVIDADE-20",
            materia: "IoT",
            trimestre: 2, // Adicionei um trimestre falso aqui só para o JS não quebrar
            titulo: "Acender Led",
            descricao: "Nesta atividade, montamos um circuito com Arduino, tanto virtualmente quanto fisicamente, utilizando um LED e um resistor. Programamos o dispositivo para fazer o LED piscar, alternando entre ligado e desligado.",
            foto: "assets/led.jpg",
            habilidades: [
                "H01: Reconhecer especificações técnicas e paradigmas de IoT",
                "H02: Integrar dispositivos para coleta automática de dados",
                "H03: Integrar dispositivos de comunicação de dados",
                "H04: Reconhecer especificações de sensoriamento e parametrização",
                "H05: Integrar projeto orientado a sensoriamento e controle"
            ],
            arquivos: ["https://drive.google.com/drive/folders/1-Nr5JFU_1V2QFEFDY5GGwnbWfq0RZ_PX?usp=sharing"],
            critica: "A atividade ajudou a desenvolver a capacidade de interpretar dados e compreender melhor o uso de tabelas, gráficos e medidas estatísticas, além de mostrar como a tecnologia pode facilitar essa análise."
        },
        {
            id: "ATIVIDADE-21",
            materia: "Linguagens",
            trimestre: 2, // Adicionei um trimestre falso aqui só para o JS não quebrar
            titulo: "Que tipo de arte você consome?",
            descricao: "Nesta atividade, produzimos um texto em inglês sobre nosso artista, filme e música favoritos, praticando o Simple Past e utilizando imagens para complementar o trabalho.",
            foto: "assets/favorite.png",
            habilidades: ["H25"],
            arquivos: ["https://docs.google.com/document/d/1cfkTE-8PIP1T05-4quzEYhWxxkcS8zU32HNb9l_zeg4/edit?usp=sharing"],
            critica: "A atividade ajudou a aprimorar a escrita em inglês e o uso do Simple Past, além de desenvolver a capacidade de pesquisar, organizar informações e expressar opiniões pessoais de forma clara."
        },
        {
            id: "ATIVIDADE-22",
            materia: "Linguagens",
            trimestre: 2, // Adicionei um trimestre falso aqui só para o JS não quebrar
            titulo: "Red1000",
            descricao: "Nesta atividade, produzimos uma redação no modelo ENEM, desenvolvendo argumentos sobre um tema proposto e praticando a estrutura dissertativo-argumentativa.",
            foto: "assets/red1000.png",
            habilidades: ["H22"],
            arquivos: ["https://drive.google.com/file/d/1AgI7gGSxmCVkHET62o4Em4PGlLk6XlUj/view?usp=sharing"],
            critica: "A atividade ajudou a aprimorar a escrita, a argumentação e a organização das ideias, além de desenvolver estratégias para a produção de redações no modelo ENEM."
        },
        {
            id: "ATIVIDADE-23",
            materia: "Linguagens",
            trimestre: 2, // Adicionei um trimestre falso aqui só para o JS não quebrar
            titulo: "Manifesto Inteligência Artificial",
            descricao: "Nesta atividade, produzimos em grupo um manifesto contemporâneo sobre inteligência artificial, criando um roteiro e um vídeo com argumentos e frases de impacto sobre seus impactos na sociedade.",
            foto: "assets/manifesto.png",
            habilidades: ["H3", "H23"],
            arquivos: ["https://youtu.be/cU8rpPaXr4U?si=23N0lpEzFeW7Ybm5"],
            critica: "A atividade ajudou a desenvolver a criatividade e a argumentação, além de estimular uma reflexão crítica sobre os impactos da inteligência artificial na sociedade."
        },
        {
            id: "ATIVIDADE-24",
            materia: "IoT",
            trimestre: 2, // Adicionei um trimestre falso aqui só para o JS não quebrar
            titulo: "Acender Led com Botão",
            descricao: "Nesta atividade, aprendemos a utilizar um push button com Arduino, simulando um circuito no Tinkercad para controlar um LED e compreender como sinais físicos podem ser transformados em comandos digitais.",
            foto: "assets/led2.jpg",
            habilidades: [
                "H01: Reconhecer especificações técnicas e paradigmas de IoT",
                "H02: Integrar dispositivos para coleta automática de dados",
                "H03: Integrar dispositivos de comunicação de dados",
                "H04: Reconhecer especificações de sensoriamento e parametrização",
                "H05: Integrar projeto orientado a sensoriamento e controle"
            ],
            arquivos: ["https://drive.google.com/drive/folders/1izRlU1vwUB-SGXICta9P_UrB3AYP4pLv?usp=sharing"],
            critica: "A atividade ajudou a compreender melhor o funcionamento do push button e sua integração com o Arduino, além de mostrar na prática como sinais físicos podem ser utilizados para controlar componentes digitais."
        },
        {
            id: "ATIVIDADE-25",
            materia: "IoT",
            trimestre: 2, // Adicionei um trimestre falso aqui só para o JS não quebrar
            titulo: "Semáforo",
            descricao: "Nesta atividade, montamos um semáforo utilizando Arduino UNO, protoboard, LEDs, resistores e jumpers. Programamos os LEDs para acender e apagar em uma sequência, simulando o funcionamento de um semáforo.",
            foto: "assets/led3.png",
            habilidades: [
                "H01: Reconhecer especificações técnicas e paradigmas de IoT",
                "H02: Integrar dispositivos para coleta automática de dados",
                "H03: Integrar dispositivos de comunicação de dados",
                "H04: Reconhecer especificações de sensoriamento e parametrização",
                "H05: Integrar projeto orientado a sensoriamento e controle"
            ],
            arquivos: ["https://drive.google.com/drive/folders/1a0fCjSqicHC-LHE305905pr7rL9dgo35?usp=sharing"],
            critica: "A atividade ajudou a compreender melhor a programação do Arduino e a montagem de circuitos, além de desenvolver a lógica de programação por meio da simulação de um semáforo."
        },
        {
            id: "ATIVIDADE-26",
            materia: "Banco de Dados",
            trimestre: 2, // Adicionei um trimestre falso aqui só para o JS não quebrar
            titulo: "Desafio BP",
            descricao: "Nesta atividade, desenvolvemos em equipe um gateway de pagamentos utilizando Node.js, React e SQLite. O projeto simulou um sistema real de pagamentos, envolvendo cobranças, aplicação de taxas, cálculo de juros e controle de limites por cartão.",
            foto: "assets/desafioBP.png",
            habilidades: [
                "--",
            ],
            arquivos: ["https://desafio-bp.netlify.app/"],
            critica: "O projeto ajudou a desenvolver conhecimentos em programação e integração entre sistemas, além de proporcionar uma experiência prática na criação de uma solução semelhante às utilizadas no mercado."
        },
        {
            id: "ATIVIDADE-27",
            materia: "Desenvolvimento de Sistemas",
            trimestre: 2, // Adicionei um trimestre falso aqui só para o JS não quebrar
            titulo: "Desafio BP - GitHub",
            descricao: "Nesta atividade, desenvolvemos em equipe um gateway de pagamentos utilizando Node.js, React e SQLite. O projeto simulou um sistema real de pagamentos, envolvendo cobranças, aplicação de taxas, cálculo de juros e controle de limites por cartão.",
            foto: "assets/desafioBP.png",
            habilidades: [
                "--",
            ],
            arquivos: ["https://github.com/Marcus-Verissimo-Bastos/desafio-bp"],
            critica: "O projeto ajudou a desenvolver conhecimentos em programação e integração entre sistemas, além de proporcionar uma experiência prática na criação de uma solução semelhante às utilizadas no mercado."
        },
        {
            id: "ATIVIDADE-28",
            materia: "Linguagens",
            trimestre: 3, // Adicionei um trimestre falso aqui só para o JS não quebrar
            titulo: "Narrativas hiperlinks - Secos e Molhados",
            descricao: "Nesta atividade, desenvolvemos um site com uma narrativa investigativa interativa inspirada no álbum de 1973 da banda Secos & Molhados. Criamos personagens, pistas, diferentes caminhos e finais para a história, utilizando elementos das músicas e do contexto histórico da época.",
            foto: "assets/secosemolhados.png",
            habilidades: [
                "C3","H15", "C4", "H22"
            ],
            arquivos: ["https://silverwhisper.netlify.app/"],
            critica: "A atividade foi interessante por unir tecnologia, música e criatividade, além de permitir desenvolver habilidades de programação e criação de sites. Também ajudou a compreender melhor o contexto histórico da época e a importância de criar experiências interativas para o usuário."        },
        {
            id: "ATIVIDADE-29",
            materia: "Linguagens",
            trimestre: 3, // Adicionei um trimestre falso aqui só para o JS não quebrar
            titulo: "Redação",
            descricao: "Nesta atividade, produzimos uma redação no modelo ENEM, desenvolvendo argumentos sobre um tema proposto e praticando a estrutura dissertativo-argumentativa.",
            foto: "assets/redacao2.png",
            habilidades: [
                "C4", "H22"
            ],
            arquivos: ["espelho_correcao (1).pdf"],
            critica: "A atividade foi interessante por unir tecnologia, música e criatividade, além de permitir desenvolver habilidades de programação e criação de sites. Também ajudou a compreender melhor o contexto histórico da época e a importância de criar experiências interativas para o usuário."        
        },
        {
            id: "ATIVIDADE-30",
            materia: "Matematica",
            trimestre: 3, // Adicionei um trimestre falso aqui só para o JS não quebrar
            titulo: "Ciclo Trigonométrico",
            descricao: "Nesta atividade, desenvolvemos um ciclo trigonométrico interativo com o objetivo de facilitar o aprendizado de Matemática. O projeto envolveu pesquisa, planejamento e construção de um material que apresenta ângulos, quadrantes, graus, radianos, seno, cosseno e tangente.",
            foto: "assets/circulo-trigonometrico.png",
            habilidades: [
                "C2", "H5", "H16"
            ],
            arquivos: ["https://canva.link/rjeerfzpfn24qh5"],
            critica: "A atividade foi interessante por transformar conceitos matemáticos em algo prático e interativo. Além de reforçar os conhecimentos sobre trigonometria, ajudou a desenvolver a criatividade, o trabalho em equipe e a capacidade de criar um material que também pode auxiliar outros estudantes no aprendizado."        
        },
        {
            id: "ATIVIDADE-31",
            materia: "Natureza",
            trimestre: 3, // Adicionei um trimestre falso aqui só para o JS não quebrar
            titulo: "Ciclos Biogeoquímicos",
            descricao: "Nesta atividade, pesquisamos os impactos de problemas ambientais nos ciclos biogeoquímicos, identificando suas causas, consequências e possíveis soluções. Também buscamos casos reais semelhantes e organizamos as informações em um painel ou apresentação.",
            foto: "assets/-",
            habilidades: [
                "C1- Compreender as ciências naturais e as tecnologias como construções humanas associadas à cultura dos povos e suas visões de mundo.",
                "H4- Identificar, em textos, diagramas, gráficos, imagens e tabelas, informações relevantes para compreender um fenômeno ou conceito relacionado às Ciências da Natureza.",
                "C2 – Aplicar os conceitos fundamentais e estruturas procedimentais das Ciências da Natureza na explicação de fenômenos cotidianos, bem como dominar processos e práticas da investigação científica.",
                "H11- Empregar procedimentos e práticas de observação, levantamento de hipótese, experimentação, coleta de dados e conclusões para resolução de problemas relacionados às Ciências da Natureza.",
                "C5 – Determinar as características das tecnologias associadas às Ciências da Natureza aplicadas em diferentes serviços ou contextos.",
                "H24- Descrever as propriedades físicas, químicas e/ou biológicas dos materiais relacionando-os às finalidades às quais se destinam."
            ],
            arquivos: ["-"],
            critica: "A atividade foi importante para compreender como as ações humanas podem afetar o equilíbrio da natureza. Além de ampliar os conhecimentos sobre os ciclos biogeoquímicos, ajudou a desenvolver a consciência ambiental e a perceber a importância de adotar práticas mais sustentáveis."        
        },
        {
            id: "ATIVIDADE-33",
            materia: "Natureza",
            trimestre: 3, // Adicionei um trimestre falso aqui só para o JS não quebrar
            titulo: "Infográfico - Magenetismo no Mundo Real",
            descricao: "Nesta atividade, pesquisamos como o magnetismo está presente em dispositivos tecnológicos do nosso cotidiano. Escolhemos um dispositivo, estudamos seu funcionamento, a participação dos ímãs e da corrente elétrica e apresentamos as informações em um infográfico.",
            foto: "assets/infografico.png",
            habilidades: [
                "C5 - Determinar as características das tecnologias associadas às Ciências da Natureza aplicadas em diferentes serviços ou contextos produtivos: indústria, manufatura, agricultura, agroindústria, extrativismo.",
                "H26 - Utilizar manuais para conhecer os processos de instalação e operação de diferentes equipamentos.",
                "H27 - Executar testes de controle para a comparação de serviços, materiais e produtos, utilizando parâmetros como custo e eficiência, empregabilidade, efeito colateral, riscos e benefícios.",
                "H28 - Reconhecer e utilizar nomenclatura e códigos científicos e tecnológicos para caracterizar materiais, substâncias e processos."
            ],
            arquivos: ["https://drive.google.com/file/d/15L-CSJ7F-2BYWZETn1uxsC1YKg5nvpeE/view?usp=sharing"],
            critica: "A atividade foi interessante por mostrar como o magnetismo é aplicado em diversas tecnologias que utilizamos no dia a dia. A pesquisa ajudou a compreender melhor os campos magnéticos e sua importância no funcionamento de equipamentos, além de desenvolver habilidades de pesquisa e apresentação."        
        },
        {
            id: "ATIVIDADE-34",
            materia: "Natureza",
            trimestre: 3, // Adicionei um trimestre falso aqui só para o JS não quebrar
            titulo: "Ebook - Óleos Essenciais",
            descricao: "Nesta atividade, realizamos pesquisas sobre uma planta e as substâncias presentes em seu óleo essencial, dando continuidade à construção de um e-book em grupo. Também acompanhamos o processo de extração do óleo essencial, registrando os materiais, as etapas e os resultados por meio de fotografias.",
            foto: "assets/oleos-essenciais.png",
            habilidades: [
                "H12 – Relacionar informações para construir modelos em Ciência e Tecnologia.",
                "H24 – Descrever propriedades físicas, químicas e/ou biológicas dos materiais, relacionando-as às suas finalidades.",
                "H25 – Identificar matérias-primas e etapas de transformação, descrevendo processos físicos, químicos e/ou biológicos."
            ],
            arquivos: ["https://docs.google.com/document/d/1InA4mbcKsOW6oAdlfVkNrskQqyrbdwW5XDNL3oDHzNU/edit?tab=t.0"],
            crítica: "A atividade foi interessante por permitir conhecer melhor as propriedades das plantas e suas aplicações, além de relacionar a teoria da Química Orgânica com uma experiência prática. Também ajudou a desenvolver habilidades de pesquisa, organização e trabalho em equipe."        
        },
        {
            id: "ATIVIDADE-35",
            materia: "Humanas",
            trimestre: 3, // Adicionei um trimestre falso aqui só para o JS não quebrar
            titulo: "República Liberal: Brasília",
            descricao: "Nesta atividade, criamos um projeto para uma nova capital brasileira, definindo seu nome, localização, planejamento urbano e principais edifícios públicos. Também desenvolvemos ideias para áreas como segurança, educação, saúde e cultura, elaborando uma justificativa para as escolhas feitas.",
            foto: "assets/república-liberal.png",
            habilidades: [
                "H36 – Propor interpretações e soluções para problemas identificados no contexto social brasileiro.",
                "H39 – Relacionar o papel das instituições sociais às soluções para problemas políticos, econômicos, sociais e ambientais no contexto da sociedade brasileira.",
                "H40 – Analisar o processo de formação das instituições sociais e políticas, compreendendo seu papel na sociedade."
            ],
            arquivos: ["https://canva.link/39pfcywiydc8tw4"],
            crítica: "A atividade foi interessante por estimular a criatividade e o pensamento crítico, permitindo imaginar soluções para melhorar a organização das cidades brasileiras. Também ajudou a compreender a importância do planejamento urbano e das instituições públicas para o desenvolvimento do país."        
        },
        {
            id: "ATIVIDADE-36",
            materia: "Humanas",
            trimestre: 3, // Adicionei um trimestre falso aqui só para o JS não quebrar
            titulo: "Juri Simulado - Era Vargas",
            descricao: "Nesta atividade, participamos de um júri simulado sobre a Era Vargas, analisando as ações do governo em diferentes áreas, como economia, direitos trabalhistas, propaganda, censura e repressão política. A atividade foi organizada em rodadas, com advogados de defesa, promotores, testemunhas, juízes e júri popular.",
            foto: "assets/juri.webp",
            habilidades: [
                "H30 - Analisar as lutas sociais e conquistas obtidas no que se refere às mudanças nas legislações ou nas políticas públicas.",
                "H27 - Analisar hipóteses e questões ambientais, sociais, econômicas, políticas e culturais, a partir de leituras e debates.",
                "H26 - Comparar pontos de vista e ações sobre práticas do indivíduo ou grupo social em diferentes contextos."
            ],
            arquivos: ["https://drive.google.com/file/d/1ZkXTlz7dw50b2a6-arccK37L9aM8XC8y/view?usp=sharing"],
            crítica: "A atividade foi interessante por permitir conhecer diferentes pontos de vista sobre a Era Vargas, desenvolvendo o pensamento crítico e a argumentação. Também ajudou a compreender melhor os acontecimentos históricos e a importância de analisar os impactos das decisões políticas na sociedade."        
        },
        {
            id: "ATIVIDADE-37",
            materia: "Humanas",
            trimestre: 3, // Adicionei um trimestre falso aqui só para o JS não quebrar
            titulo: "Guerra Fria",
            descricao: "Nesta atividade, realizamos uma pesquisa sobre a Guerra Fria, abordando as disputas políticas, econômicas, militares e ideológicas entre Estados Unidos e União Soviética. Organizamos as informações em uma apresentação no Canva, incluindo personagens históricos, conflitos, ditaduras, armamentos, atletas e comparações entre as duas potências.",
            foto: "assets/guerra-fria.webp",
            habilidades: [
                "C5",
                "H28 – Analisar as diversas fontes de informação e a influência na formação da opinião do indivíduo e na construção da vida em sociedade.",
                "H30 – Analisar as lutas sociais e conquistas obtidas no que se refere às mudanças nas legislações ou nas políticas públicas.",
                "H32 – Relacionar ética, moral, cidadania e democracia na organização das sociedades.",
                "C6",
                "H39 – Relacionar o papel das instituições sociais às soluções para problemas políticos, econômicos, sociais e ambientais no contexto da sociedade brasileira.",
                "H40 – Analisar o processo de formação das instituições sociais e políticas, compreendendo seu papel na sociedade."
            ],
            arquivos: ["https://canva.link/idvv1m5iskd6mw8"],
            crítica: "A atividade foi importante para compreender melhor os conflitos e as disputas que marcaram o período da Guerra Fria. A pesquisa ajudou a desenvolver o pensamento crítico e a perceber como as rivalidades entre as superpotências influenciaram a política, a economia e a sociedade mundial."        },
        {
            id: "ATIVIDADE-38",
            materia: "Banco de Dados",
            trimestre: 3, // Adicionei um trimestre falso aqui só para o JS não quebrar
            titulo: "Hackaton",
            descricao: "Participei do Desafio Florianópolis (Hackathon), desenvolvendo uma proposta estruturada pela matriz 5W2H e apresentada em formato Pitch.",
            foto: "assets/hackaton.webp",
            habilidades: ['--'
            ],
            arquivos: ["https://canva.link/3w5irhydxs0igbe"],
            crítica: "A atividade foi importante para compreender a tecnologia e o trabalho em equipe para criacao de projetos inovadores. A participação no Hackathon ajudou a desenvolver habilidades de pesquisa, planejamento e apresentação, além de estimular a criatividade e a colaboração entre os participantes."},
    ];

    const containerGrid = document.getElementById('portfolio-grid');

    function renderizarPortfolio() {
        if (!containerGrid) return; // Segurança caso a grid não exista na página
        containerGrid.innerHTML = '';

        atividades.forEach(atividade => {
            const materiaFiltrada = atividade.materia
                .toLowerCase()
                .normalize('NFD')
                .replace(/[\u0300-\u036f]/g, "")
                .replace(/\s+/g, "-");

            const trimestreFiltrado = `t${atividade.trimestre}`;

            const classesCSS = {
                "matematica": "math",
                "ciencias": "sciences",
                "natureza": "sciences",
                "historia": "history",
                "humanas": "history",
                "linguagens": "languages",
                "banco-de-dados": "database",
                "modelagem-de-sistemas": "systems",
                "iot": "iot",
                "desenvolvimento-de-sistemas": "systems-development"
            };
            const classeMateria = classesCSS[materiaFiltrada] || materiaFiltrada;

            const cardHTML = `
                <div class="card glass-panel scroll-reveal ${classeMateria} ${trimestreFiltrado}" 
                     data-materia="${materiaFiltrada}" 
                     data-trimestre="${trimestreFiltrado}">
                    
                    <div class="card-glow"></div>
                    
                    <div class="card-content">
                        <span class="badge">${atividade.materia} - ${atividade.trimestre}º Tri</span>
                        <h3>${atividade.titulo}</h3>
                        <p>${atividade.descricao}</p>
                        
                        <a href="#" class="btn-card btn-abrir-modal" data-id="${atividade.id}">
                            Ver detalhes <i class="fas fa-arrow-right"></i>
                        </a>
                    </div>
                </div>
            `;

            containerGrid.innerHTML += cardHTML;
        });
    }

    // A MÁGICA ACONTECE AQUI: Chamamos a função IMEDIATAMENTE para gerar o HTML
    renderizarPortfolio();

    // =======================================================================
    // ATENÇÃO: Tudo abaixo daqui precisa que os cards já existam no HTML!
    // =======================================================================

    // Agora sim nós procuramos pelos cards, porque eles acabaram de ser criados!
    // Escopado ao portfolio-grid para não pegar os cards de "Portfólios Antigos",
    // que não têm data-materia/data-trimestre e seriam escondidos pelos filtros.
    const cards = containerGrid.querySelectorAll('.card');
    const botoesAbrir = document.querySelectorAll('.btn-abrir-modal');
    const revealElements = document.querySelectorAll('.scroll-reveal');

    // --- 4. MODAL ---
    // --- 4. MODAL ---

    const painelOverlay = document.getElementById('painelOverlay');

    const btnFechar = document.getElementById('fecharPainelBtn');



    if (painelOverlay) {

        botoesAbrir.forEach(botao => {

            botao.addEventListener('click', (e) => {

                e.preventDefault();



                // 1. Pegar o ID da atividade que foi clicada

                const atividadeId = botao.getAttribute('data-id');



                // 2. Encontrar a atividade correspondente no array de dados

                const atividade = atividades.find(item => item.id === atividadeId);



                if (atividade) {

                    // 3. Preencher os dados no modal



                    // Título

                    painelOverlay.querySelector('.painel-header h2').textContent = atividade.titulo;



                    // Matéria e Trimestre

                    painelOverlay.querySelector('.painel-body .habilidades span b').textContent = `${atividade.materia} - ${atividade.trimestre}º Tri`;



                    // Descrição

                    painelOverlay.querySelector('.descricao').textContent = atividade.descricao;

                    // INCLUA ESTA PARTE PARA A CRÍTICA:

                    const containerCritica = painelOverlay.querySelector('.critica-container');

                    const textoCritica = painelOverlay.querySelector('.critica-texto');



                    if (atividade.critica && atividade.critica.trim() !== "") {

                        textoCritica.textContent = atividade.critica;

                        containerCritica.style.display = "block"; // Mostra se tiver texto

                    } else {

                        containerCritica.style.display = "none"; // Esconde se estiver vazio

                    }


                    // Imagem

                    const imgElement = painelOverlay.querySelector('.imagens img');

                    imgElement.src = atividade.foto;

                    imgElement.alt = `Imagem de ${atividade.titulo}`;



                    // Habilidades (Limpamos a div e criamos os spans dinamicamente)

                    const containerTags = painelOverlay.querySelectorAll('.habilidades')[1]; // Pega a segunda div .habilidades

                    containerTags.innerHTML = '';

                    atividade.habilidades.forEach(habilidade => {

                        containerTags.innerHTML += `<span class="tag">${habilidade}</span>`;

                    });



                    // Anexos (Arquivos e links do Canva)

                    const listaAnexos = painelOverlay.querySelector('.anexos ul');

                    listaAnexos.innerHTML = '';

                    atividade.arquivos.forEach(arquivo => {

                        // Verifica se o arquivo é um link de fora (ex: Canva) ou um PDF local

                        if (arquivo.startsWith('http')) {

                            listaAnexos.innerHTML += `<li><a href="${arquivo}" target="_blank" style="color: var(--primary-orange); text-decoration: underline;">🔗 Acessar Link Externo</a></li>`;

                        } else {

                            listaAnexos.innerHTML += `<li>📄 ${arquivo}</li>`;

                        }

                    });

                }

                const btnBaixar = document.getElementById('btnBaixarAnexos');

                if (btnBaixar) {

                    // Clonamos o botão para remover eventos de cliques de outras atividades (evita baixar duplicado)

                    const novoBtn = btnBaixar.cloneNode(true);

                    btnBaixar.parentNode.replaceChild(novoBtn, btnBaixar);



                    // Se não tiver arquivos, esconde o botão

                    if (!atividade.arquivos || atividade.arquivos.length === 0) {

                        novoBtn.style.display = 'none';

                    } else {

                        novoBtn.style.display = 'inline-flex'; // Mantém o botão visível



                        // Evento de clique para baixar

                        novoBtn.addEventListener('click', () => {

                            atividade.arquivos.forEach(arquivo => {

                                if (arquivo.startsWith('http')) {

                                    // Se for link externo (Canva, etc), abre em nova aba

                                    window.open(arquivo, '_blank');

                                } else {

                                    // Se for arquivo local, força o download

                                    const linkVirtual = document.createElement('a');

                                    linkVirtual.href = arquivo;

                                    linkVirtual.download = arquivo.split('/').pop(); // Pega só o nome do arquivo

                                    document.body.appendChild(linkVirtual);

                                    linkVirtual.click();

                                    document.body.removeChild(linkVirtual);

                                }

                            });

                        });

                    }

                }

                // 4. Finalmente, abre o painel já preenchido!

                painelOverlay.classList.add('ativo');

            });

        });



        const fecharModal = () => painelOverlay.classList.remove('ativo');

        if (btnFechar) btnFechar.addEventListener('click', fecharModal);



        painelOverlay.addEventListener('click', (e) => {

            if (e.target === painelOverlay) fecharModal();

        });



        document.addEventListener('keydown', (e) => {

            if (e.key === "Escape") fecharModal();

        });

    }
    // --- 5. SISTEMA DE FILTROS DINÂMICOS ---
    const filterBtnGroups = document.querySelectorAll('.botoes-filtro');
    let filtrosAtivos = {
        materia: 'all',
        trimestre: 'all'
    };

    filterBtnGroups.forEach(group => {
        const buttons = group.querySelectorAll('.filter-btn');
        const groupName = group.getAttribute('data-filter-group');

        buttons.forEach(btn => {
            btn.addEventListener('click', () => {
                group.querySelector('.filter-btn.active').classList.remove('active');
                btn.classList.add('active');
                filtrosAtivos[groupName] = btn.getAttribute('data-filter');
                aplicarFiltros();
            });
        });
    });

    function aplicarFiltros() {
        cards.forEach(card => {
            const matMatch = filtrosAtivos.materia === 'all' || card.getAttribute('data-materia') === filtrosAtivos.materia;
            const triMatch = filtrosAtivos.trimestre === 'all' || card.getAttribute('data-trimestre') === filtrosAtivos.trimestre;

            if (matMatch && triMatch) {
                card.style.display = 'block';
                requestAnimationFrame(() => {
                    card.classList.remove('hidden-filter');
                    card.style.opacity = '1';
                    card.style.transform = 'scale(1)';
                });
            } else {
                card.style.opacity = '0';
                card.style.transform = 'scale(0.8)';
                card.classList.add('hidden-filter');
                setTimeout(() => {
                    if (card.classList.contains('hidden-filter')) card.style.display = 'none';
                }, 400);
            }
        });
    }

    // --- 6. EFEITO 3D TILT NOS CARDS ---
    if (!isMobile) {
        cards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;

                card.style.setProperty('--mouse-x', `${x}px`);
                card.style.setProperty('--mouse-y', `${y}px`);

                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                const rotateX = ((y - centerY) / centerY) * -10;
                const rotateY = ((x - centerX) / centerX) * 10;

                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
            });

            // Adicionando o efeito de hover do cursor também nos novos cards!
            card.addEventListener('mouseenter', () => {
                cursorGlow.style.transform += ' scale(1.5)';
                cursorGlow.style.background = 'rgba(255, 106, 0, 0.1)';
                cursorGlow.style.borderColor = 'rgba(255, 255, 255, 0.5)';
            });
            card.addEventListener('mouseleave', () => {
                cursorGlow.style.background = 'transparent';
                cursorGlow.style.borderColor = 'var(--primary-orange)';
            });
        });
    }

    // --- 7. SCROLL REVEAL ---
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // --- 8. NAVBAR E MENU MOBILE ---
    const navbar = document.getElementById('navbar');
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.getElementById('nav-links');
    const sections = document.querySelectorAll('section');
    const navA = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        updateActiveNavLink();
    });

    if (mobileMenu) {
        mobileMenu.addEventListener('click', () => {
            mobileMenu.classList.toggle('is-active');
            navLinks.classList.toggle('active');
        });
    }

    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            if (mobileMenu) mobileMenu.classList.remove('is-active');
            navLinks.classList.remove('active');
        });
    });

    function updateActiveNavLink() {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (window.scrollY >= (sectionTop - 150)) {
                current = section.getAttribute('id');
            }
        });

        navA.forEach(a => {
            a.classList.remove('active');
            if (a.getAttribute('href').includes(current) && current !== '') {
                a.classList.add('active');
            }
        });
    }
}); // <-- FIM DO DOMContentLoaded PRINCIPAL


// --- FUNÇÕES GLOBAIS (Fora do DOMContentLoaded) ---
function toggleGosto(elementoClicado) {
    const itemAtual = elementoClicado.parentElement;
    const todosItens = document.querySelectorAll('.gosto-item');
    todosItens.forEach(item => {
        if (item !== itemAtual) item.classList.remove('ativo');
    });
    itemAtual.classList.toggle('ativo');
}

const imagensGaleria = [
    "assets/foto1.jpg",
    "assets/foto2.jpg",
    "assets/foto3.jpg",
    "assets/foto4.jpg"
];
let indiceAtual = 0;

function mudarImagem(direcao) {
    const imgElement = document.getElementById("imagem-carrossel");
    imgElement.style.opacity = 0;
    setTimeout(() => {
        indiceAtual += direcao;
        if (indiceAtual >= imagensGaleria.length) indiceAtual = 0;
        else if (indiceAtual < 0) indiceAtual = imagensGaleria.length - 1;
        imgElement.src = imagensGaleria[indiceAtual];
        imgElement.style.opacity = 1;
    }, 300);
}