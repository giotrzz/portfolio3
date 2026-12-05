// Dados do portfólio. Para adicionar um projeto, inclua um item em `projetos`.
// Campos extras (papel, problema, solucao, ...) ativam o botão "Ver detalhes".
window.DADOS = {
  "sobre": {
    "bio": "Sou estudante de tecnologia que ama explorar o mundo tech e suas inovações contínuas. Além de nerd, tenho outros hobbies, como futebol e tênis de mesa.",
    "foto": "foto_gi.jpeg",
    "tags": [
      {
        "cor": "tag-blue",
        "texto": "Python"
      },
      {
        "cor": "tag-orange",
        "texto": "HTML"
      },
      {
        "cor": "tag-green",
        "texto": "CSS"
      },
      {
        "cor": "tag-dark",
        "texto": "Flask"
      },
      {
        "cor": "tag-yellow",
        "texto": "JavaScript"
      },
      {
        "cor": "tag-teal",
        "texto": "Bootstrap"
      },
      {
        "cor": "tag-red",
        "texto": "SQL"
      }
    ]
  },
  "projetos": [
    {
      "id": 0,
      "categoria": "dados",
      "thumb": "linear-gradient(135deg, #41489E, #9792CB)",
      "titulo": "Análise do Censo 2022: São José dos Campos",
      "descricao": "Projeto para a Secretaria de Planejamento Urbano de São José dos Campos que transforma dados do Censo Demográfico em informações para apoiar decisões da gestão municipal.",
      "detalhe": "Projeto Integrador do 1º semestre (DSM, FATEC São José dos Campos), em equipe. Atuei como Scrum Master e também contribuí com código e análise de dados.",
      "tags": [
        {
          "cor": "tag-blue",
          "texto": "Python"
        },
        {
          "cor": "tag-dark",
          "texto": "Flask"
        },
        {
          "cor": "tag-orange",
          "texto": "HTML"
        },
        {
          "cor": "tag-green",
          "texto": "CSS"
        },
        {
          "cor": "tag-teal",
          "texto": "Pandas"
        },
        {
          "cor": "tag-yellow",
          "texto": "NumPy"
        }
      ],
      "link": "https://github.com/koitech-API/ProjectAPI",
      "linkIcone": "github",
      "linkTexto": "Ver no GitHub"
    },
    {
      "id": 1,
      "categoria": "web",
      "thumb": "linear-gradient(135deg, #852736, #AA74A0)",
      "titulo": "KoiTech-Aero: Plataforma de Normas Aeronáuticas",
      "descricao": "Sistema web para gerenciamento, consulta e rastreabilidade de normas técnicas aeronáuticas, desenvolvido em parceria com a Akaer.",
      "detalhe": "Projeto Integrador (DSM, FATEC São José dos Campos), em equipe. Atuei como full stack, no front-end e no back-end.",
      "tags": [
        {
          "cor": "tag-dark",
          "texto": "TypeScript"
        },
        {
          "cor": "tag-teal",
          "texto": "React"
        },
        {
          "cor": "tag-green",
          "texto": "Node.js"
        },
        {
          "cor": "tag-blue",
          "texto": "Fastify"
        },
        {
          "cor": "tag-orange",
          "texto": "PostgreSQL"
        },
        {
          "cor": "tag-red",
          "texto": "Docker"
        }
      ],
      "link": "https://github.com/Koitech-Aero",
      "linkIcone": "github",
      "linkTexto": "Ver no GitHub"
    },
    {
      "titulo": "NEWELOG: Gestão de Frota com Motoristas Agregados",
      "categoria": "web",
      "thumb": "linear-gradient(135deg, #41489E, #AA74A0)",
      "descricao": "Sistema de gestão de frota da NEWE Logística Integrada, construído com microsserviços e front-end em React.",
      "detalhe": "Projeto Integrador do 3º semestre (DSM, FATEC São José dos Campos), de set. a nov. de 2026, com parceiro real.",
      "tags": [
        {
          "cor": "tag-blue",
          "texto": "Java"
        },
        {
          "cor": "tag-green",
          "texto": "Spring Boot"
        },
        {
          "cor": "tag-teal",
          "texto": "React"
        },
        {
          "cor": "tag-dark",
          "texto": "TypeScript"
        },
        {
          "cor": "tag-orange",
          "texto": "PostgreSQL"
        },
        {
          "cor": "tag-red",
          "texto": "Docker"
        }
      ],
      "link": "https://github.com/Koitech-Log/Koitech-Log-3DSM-Newelog",
      "linkIcone": "github",
      "linkTexto": "Ver no GitHub",
      "papel": "Desenvolvedora full stack.",
      "problema": "A NEWE acompanhava os motoristas agregados e seus veículos sem um sistema único para cadastro, importação de manifestos, rentabilidade e ranking.",
      "solucao": "Sistema de gestão de frota com cadastro de motoristas e veículos, importação de manifestos e de veículos em CSV, dashboard de rentabilidade, ranking mensal e login com perfis de Gestor e Operador.",
      "tecnologias": [
        "Java 21",
        "Spring Boot 3.5",
        "Spring Security",
        "JWT",
        "PostgreSQL 16",
        "Flyway",
        "React",
        "TypeScript",
        "Vite",
        "Docker",
        "GitHub Actions",
        "Jira"
      ],
      "metodologia": "Desenvolvimento ágil com Scrum, em 3 sprints de 3 semanas, com o projeto gerenciado no Jira. O desenvolvimento seguiu a arquitetura do GitHub: um repositório por microsserviço, com branches de funcionalidade que entram na develop por Pull Request e depois seguem para a main.",
      "desafios": [
        "Arquitetura de microsserviços (auth, motoristas, manifesto e ranking) com um único JWT, emitido pelo auth-service e validado por todos os serviços.",
        "Importação de CSV de veículos entre o manifesto-service e o motoristas-service, com validação por linha (campos obrigatórios, placa inválida, duplicada no arquivo ou já existente no banco) e resultado com o motivo de cada erro."
      ],
      "resultados": [
        "Sistema entregue em 5 componentes: 4 microsserviços e o front-end, cada um em seu repositório, reunidos como submódulos Git no repositório principal.",
        "Front-end publicado em newelog.vercel.app."
      ],
      "hardSkills": [
        {
          "nome": "Java e Spring Boot",
          "detalhe": "Endpoints e regras de validação nos microsserviços, como o upload e a validação do CSV de veículos."
        },
        {
          "nome": "Microsserviços e JWT",
          "detalhe": "Serviços separados por domínio, com autenticação única entre eles."
        },
        {
          "nome": "React e TypeScript",
          "detalhe": "Telas e atualizações no front-end, incluindo o fluxo de importação de veículos."
        },
        {
          "nome": "Git, GitHub e Jira",
          "detalhe": "Fluxo de branches e Pull Requests e acompanhamento das tarefas por sprint."
        }
      ],
      "contribuicao": "Participei do desenvolvimento dos microsserviços e das telas do front-end, além das atualizações da interface ao longo das sprints. Os serviços do sistema são: o Auth Service, responsável por login, emissão de JWT e gestão de usuários; o Motoristas Service, que cuida de motoristas, veículos, viagens, dashboard financeiro e rentabilidade média; o Manifesto Service, que importa os CSV de manifestos e de veículos e se integra ao motoristas-service; e o Ranking Service, que calcula a pontuação e o ranking mensal de motoristas e veículos a partir das viagens do motoristas-service.",
      "softSkills": [
        {
          "nome": "Trabalho em equipe",
          "motivo": "As tarefas eram divididas em dupla, cada uma com a sua parte, e o código era revisado por Pull Requests antes de entrar na develop."
        },
        {
          "nome": "Comunicação",
          "motivo": "As decisões de regra de negócio, como os valores aceitos no cadastro de tipo de veículo, eram alinhadas entre os desenvolvedores e o PO antes de serem implementadas."
        }
      ],
      "id": 2
    }
  ],
  "habilidades": [
    {
      "emoji": "💻",
      "gradiente": "linear-gradient(135deg, #41489E, #9792CB)",
      "titulo": "Linguagens",
      "descricao": "Python, Java, JavaScript, TypeScript, SQL, HTML e CSS"
    },
    {
      "emoji": "⚙️",
      "gradiente": "linear-gradient(135deg, #852736, #AA74A0)",
      "titulo": "Back-end",
      "descricao": "Spring Boot, Flask, FastAPI, Node.js e Fastify"
    },
    {
      "emoji": "🎨",
      "gradiente": "linear-gradient(135deg, #AA74A0, #E2C99E)",
      "titulo": "Front-end",
      "descricao": "React, Bootstrap, HTML e CSS"
    },
    {
      "emoji": "🗄️",
      "gradiente": "linear-gradient(135deg, #41489E, #AA74A0)",
      "titulo": "Bancos de dados",
      "descricao": "PostgreSQL e SQL"
    },
    {
      "emoji": "📊",
      "gradiente": "linear-gradient(135deg, #9792CB, #852736)",
      "titulo": "Dados e IA",
      "descricao": "Pandas, NumPy, Google Colab e DSPy"
    },
    {
      "emoji": "🛠️",
      "gradiente": "linear-gradient(135deg, #1a1830, #41489E)",
      "titulo": "Ferramentas",
      "descricao": "Git, GitHub, Docker, Jira e Scrum"
    }
  ],
  "cursos": [
    {
      "emoji": "🎓",
      "gradiente": "linear-gradient(135deg, #41489E, #AA74A0)",
      "titulo": "Escola de Inovadores",
      "descricao": "Certificado de conclusão da Escola de Inovadores.",
      "linkCertificado": "certificado_escola_inovadores.pdf"
    }
  ],
  "formacao": [
    {
      "periodo": "2025 — Atual",
      "titulo": "Tecnólogo em Desenvolvimento de Software Multiplataforma",
      "instituicao": "Ensino Superior",
      "descricao": "Formação moderna que une conhecimentos de computação, sistemas operacionais, lógica e matemática com tecnologias para desenvolvimento de software web, mobile, IA, banco de dados e computação em nuvem."
    },
    {
      "periodo": "Concluído",
      "titulo": "Técnico em Informática",
      "instituicao": "Ensino Médio Técnico",
      "descricao": "Bases sólidas em lógica de programação, hardware, redes e sistemas operacionais. Desenvolvimento de habilidades como organização, trabalho em equipe e inovação."
    }
  ]
}
