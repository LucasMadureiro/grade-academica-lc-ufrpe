/* ===============================
   DADOS BÁSICOS E BANCO DE DISCIPLINAS
=============================== */
const ordemHorarios = ["M23", "M45", "T23", "T45", "N12", "N34"];

const horarios = {
  M23: "08:00–10:00",
  M45: "10:00–12:00",
  T23: "14:00–16:00",
  T45: "16:00–18:00",
  N12: "18:30–20:10",
  N34: "20:10–21:50"
};

const dias = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

/* Banco de Dados LCC (Noite) */
const disciplinasLCC = [
  // 1º Período
  {p:1, n:"Produção de Textos I", h:["3N12","6N34"], g:1},
  {p:1, n:"Fund. Filosóficos", h:["3N34","5N12"], g:1, equiv:["Fundamento da Educação"]},
  {p:1, n:"Psicologia I", h:["2N12","5N34"], g:1, equiv:["Psicologia da Educação I"]},
  {p:1, n:"Matemática Discreta I", h:["4N34","6N12"], g:2},
  {p:1, n:"Pensamento Computacional", h:["2N34","4N12"], g:4},
  {p:1, n:"Introdução a AVA", h:["7M45"], g:4, equiv:["Elementos da Informática"]},

  // 2º Período
  {p:2, n:"Psicologia II", h:["3N34","5N12"], g:1, req:["Psicologia I"], equiv:["Psicologia da Educação II"]},
  {p:2, n:"Educação Brasileira", h:["3N12","6N34"], g:1, equiv:["Estrutura e Funcionamento da Educação Brasileira"]},
  {p:2, n:"Calculo NI", h:["2N34","4N12"], g:2, equiv:["Cálculo A I", "Cálculo NI"]},
  {p:2, n:"Programação I", h:["2N12","5N34"], g:4, req:["Pensamento Computacional"], equiv:["Introdução a Programação I", "Introdução à Programação I"]},
  {p:2, n:"Matemática Discreta II", h:["4N34","6N12"], g:2, req:["Matemática Discreta I"]},
  {p:2, n:"Lab Programação I", h:["7M23"], g:4, coreq:["Programação I"]},

  // 3º Período
  {p:3, n:"Didática", h:["4N34","6N12"], g:1, equiv:["Didática A"]},
  {p:3, n:"Algoritmos e Estruturas de Dados", h:["3N12","6N34"], g:4, req:["Programação I", "Matemática Discreta I"]},
  {p:3, n:"Calculo NII", h:["2N34","4N12"], g:2, req:["Calculo NI"], equiv:["Cálculo NII"]},
  {p:3, n:"Circuitos Digitais", h:["3N34","5N12"], g:4},
  {p:3, n:"Programação II", h:["2N12","5N34"], g:4, req:["Programação I", "Pensamento Computacional"], equiv:["Introdução a Programação II", "Introdução à Programação II"]},
  {p:3, n:"Lab Programação II", h:["7M45"], g:4, coreq:["Programação II"]},

  // 4º Período
  {p:4, n:"Metodologia do Ensino", h:["2N12","4N34"], g:1, req:["Didática"]},
  {p:4, n:"Banco de Dados I", h:["3N34","6N12"], g:5, req:["Algoritmos e Estruturas de Dados", "Programação I", "Programação II"], equiv:["Banco de Dados S"]},
  {p:4, n:"Teoria da Computação", h:["2N34","5N12"], g:4, req:["Matemática Discreta I", "Matemática Discreta II"], equiv:["Introdução a Teoria da Computação"]},
  {p:4, n:"Estatística Exploratória I", h:["4N12","6N34"], g:2, req:["Calculo NI", "Calculo NII"]},
  {p:4, n:"Arquitetura de Computadores", h:["3N12","5N34"], g:4, req:["Circuitos Digitais"], equiv:["Infra-estrutura de Hardware", "Arquitetura e Organização de Computadores"]},
  {p:4, n:"Aspectos Humanos", h:["7M23","7M45"], g:3, equiv:["Aspectos Filosóficos e Sociológicos da Informática"]},

  // 5º Período
  {p:5, n:"Engenharia de Software", h:["2N34","4N12"], g:5},
  {p:5, n:"Algebra Linear NI", h:["3N12","6N34"], g:2, equiv:["Álgebra Vetorial e Linear para Computação"]},
  {p:5, n:"Redes", h:["2N12","5N34"], g:5, equiv:["Rede e Sistemas Internet", "Redes de Computadores"]},
  {p:5, n:"Sistemas Operacionais", h:["3N34","5N12"], g:4, req:["Algoritmos e Estruturas de Dados", "Circuitos Digitais", "Arquitetura de Computadores", "Programação I", "Matemática Discreta I"], equiv:["Infra-estrutura de Software"]},
  {p:5, n:"Metodologia Científica", h:["4N34","6N12"], g:1, equiv:["Métodos de Expressão Técnica e Científico", "Metodologia Científica Aplicada à Computação"]},
  {p:5, n:"Prática Ensino I", h:["7M23","7M45"], g:1, equiv:["Prática de Ensino de Banco de Dados"]},

  // 6º Período
  {p:6, n:"ESO I", h:["2N12","2N34"], g:3, req:["Fund. Filosóficos", "Educação Brasileira", "Metodologia do Ensino"]},
  {p:6, n:"Inteligência Artificial", h:["3N34","5N12"], g:5, req:["Programação II", "Pensamento Computacional"], equiv:["Introdução a Inteligência Artificial"]},
  {p:6, n:"Interação Homem Máquina", h:["3N12","5N34"], g:5, equiv:["Interfaces Homem-Máquina"]},
  {p:6, n:"Prática Ensino II", h:["7M23","7M45"], g:1, equiv:["Prática de Ensino de Programação"]},
  {p:6, n:"Tecnologias na Educação", h:["4N12","6N34"], g:3},

  // 7º Período
  {p:7, n:"Educação Étnico-Racial", h:["2N34","5N12"], g:1},
  {p:7, n:"ESO II", h:["3N12","3N34"], g:3, req:["Fund. Filosóficos", "Educação Brasileira", "Metodologia do Ensino", "ESO I"]},
  {p:7, n:"Educação a Distância", h:["2N12","5N34"], g:5, req:["Fund. Filosóficos"]},

  // 8º Período
  {p:8, n:"Libras", h:["2N12","4N34"], g:3},
  {p:8, n:"ESO III", h:["6N12","6N34"], g:3, req:["Fund. Filosóficos", "Educação Brasileira", "Metodologia do Ensino", "ESO I", "ESO II"]},
  {p:8, n:"Projeto Software Educacional", h:["2N34","4N12"], g:5, req:["Engenharia de Software", "Programação II", "Pensamento Computacional"], equiv:["Projeto de Desenvolvimento de Software"]},

  // 9º Período
  {p:9, n:"ESO IV", h:["5N12","5N34"], g:3, req:["Fund. Filosóficos", "Educação Brasileira", "Metodologia do Ensino", "ESO I", "ESO II", "ESO III"]},
  {p:9, n:"TCC", h:["7M45"], g:3, req:["Metodologia Científica"]}
];

/* Banco de Dados BCC (Tarde - 1º ao 5º Período) */
const disciplinasBCC = [
  // 1º Período
  {p:1, n:"Matemática Discreta I", h:["4T45","6T23"], g:2},
  {p:1, n:"Cálculo NI", h:["2T45","4T23"], g:2, equiv:["Calculo NI", "Cálculo A I"]},
  {p:1, n:"Introdução à Ciência da Computação", h:["3T23","6T45"], g:4},
  {p:1, n:"Álgebra Vetorial e Linear para Computação", h:["3T45","5T23"], g:2, equiv:["Algebra Linear NI"]},
  {p:1, n:"Introdução à Programação I", h:["2T23","5T45"], g:4, equiv:["Programação I", "Introdução a Programação I"]},

  // 2º Período
  {p:2, n:"Matemática Discreta II", h:["4T45","6T23"], g:2},
  {p:2, n:"Cálculo NII", h:["2T45","4T23"], g:2, equiv:["Calculo NII"]},
  {p:2, n:"Algoritmos e Estruturas de Dados", h:["3T23","6T45"], g:4},
  {p:2, n:"Metodologia Científica Aplicada à Computação", h:["3T45","5T23"], g:3, equiv:["Metodologia Científica", "Métodos de Expressão Técnica e Científico"]},
  {p:2, n:"Introdução à Programação II", h:["2T23","5T45"], g:4, equiv:["Programação II", "Introdução a Programação II"]},

  // 3º Período
  {p:3, n:"Teoria da Computação", h:["4T45","6T23"], g:4, equiv:["Introdução a Teoria da Computação"]},
  {p:3, n:"Física Aplicada à Computação", h:["2T45","4T23"], g:2},
  {p:3, n:"Projeto e Análise de Algoritmos", h:["3T23","6T45"], g:4},
  {p:3, n:"Circuitos Digitais", h:["3T45","5T23"], g:4},
  {p:3, n:"Estatística Exploratória I", h:["2T23","5T45"], g:2},

  // 4º Período
  {p:4, n:"Banco de Dados S", h:["4T45","6T23"], g:5, equiv:["Banco de Dados I"]},
  {p:4, n:"Engenharia de Software", h:["2T45","4T23"], g:5},
  {p:4, n:"Redes de Computadores", h:["3T23","6T45"], g:5, equiv:["Redes", "Rede e Sistemas Internet"]},
  {p:4, n:"Arquitetura e Organização de Computadores", h:["3T45","5T23"], g:4, equiv:["Arquitetura de Computadores", "Infra-estrutura de Hardware"]},
  {p:4, n:"Paradigmas de Programação", h:["2T23","5T45"], g:4},

  // 5º Período
  {p:5, n:"Compiladores", h:["4T45","6T23"], g:4},
  {p:5, n:"Projeto de Desenvolvimento de Software", h:["2T45","4T23"], g:5, equiv:["Projeto Software Educacional"]},
  {p:5, n:"Sistemas Distribuídos", h:["3T23","6T45"], g:5},
  {p:5, n:"Sistemas Operacionais", h:["3T45","5T23"], g:4, equiv:["Infra-estrutura de Software"]},
  {p:5, n:"Inteligência Artificial", h:["2T23","5T45"], g:5, equiv:["Introdução a Inteligência Artificial"]}
];

const cursosConfig = {
  lcc: {
    sigla: "LCC",
    titulo: "Disciplinas por Período — LCC (Noite)",
    maxPeriodos: 9,
    limiteHorasSemanais: 28, // Art. 233 CEPE 744/2024 (Noturno)
    disciplinas: disciplinasLCC
  },
  bcc: {
    sigla: "BCC",
    titulo: "Disciplinas por Período — BCC (Tarde)",
    maxPeriodos: 5,
    limiteHorasSemanais: 36, // Art. 233 CEPE 744/2024 (Vespertino/Matutino)
    disciplinas: disciplinasBCC
  }
};

const todasDisciplinas = [...disciplinasLCC, ...disciplinasBCC];
const insignias = ["", "⛰️", "💧", "⚡", "🌿", "💖", "🔮", "🌋", "🌍", "🏆"];

/* ===============================
   BASE OFICIAL: CALENDÁRIO 2027 (SEDE) & REGULAMENTO CEPE 744/2024
=============================== */
const calendario2027Sede = [
  // 2027.1
  { inicio: "2027-03-01", fim: "2027-03-02", semestre: "2027.1", titulo: "Matrícula Regular e R.O.D.A. (SIGAA)", desc: "Solicitação de turmas no SIGAA para 2027.1 (processamento nos dias 04 e 05/03)." },
  { inicio: "2027-03-01", fim: "2027-04-02", semestre: "2027.1", titulo: "Suspensão de Programa (Trancamento do Semestre)", desc: "Prazo para trancar o semestre inteiro (suspensão total de vínculo no período)." },
  { inicio: "2027-03-05", fim: "2027-03-29", semestre: "2027.1", titulo: "Trancamento de Matrícula em Turmas", desc: "Prazo no SIGAA para trancar disciplinas isoladas sem reprovação por nota/falta." },
  { inicio: "2027-03-08", fim: "2027-03-08", semestre: "2027.1", titulo: "Início das Aulas 2027.1 (Sede)", desc: "Primeiro dia letivo do semestre 2027.1 na Sede (102 dias letivos previstos)." },
  { inicio: "2027-03-08", fim: "2027-03-09", semestre: "2027.1", titulo: "Rematrícula (Ajustes no SIGAA)", desc: "Ajuste de matrícula no SIGAA (processamento nos dias 11 e 12/03)." },
  { inicio: "2027-03-13", fim: "2027-03-13", semestre: "2027.1", titulo: "Matrícula Extraordinária", desc: "Vagas residuais por ordem imediata de clique (não aceita cadeiras com correquisito)." },
  { inicio: "2027-05-28", fim: "2027-05-28", semestre: "2027.1", titulo: "Prazo Final: Aproveitamento / Incorporação de Estudos", desc: "Data limite para solicitar dispensa/equivalência de disciplinas cursadas anteriormente." },
  { inicio: "2027-06-24", fim: "2027-06-24", semestre: "2027.1", titulo: "Prazo Final: Análise de Atividades Autônomas", desc: "Data limite para submeter certificados de horas complementares em 2027.1." },
  { inicio: "2027-07-10", fim: "2027-07-10", semestre: "2027.1", titulo: "Término das Aulas e Limite de Defesa de TCC / ESO", desc: "Último dia de aula de 2027.1 e prazo final para defesa de TCC e entrega de relatório de estágio." },
  { inicio: "2027-07-12", fim: "2027-07-19", semestre: "2027.1", titulo: "Provas Finais 2027.1", desc: "Semana de exames finais de 2027.1 (atenção: 16/07 é feriado municipal em Recife)." },

  // 2027.2
  { inicio: "2027-08-02", fim: "2027-08-03", semestre: "2027.2", titulo: "Matrícula Regular e R.O.D.A. 2027.2 (SIGAA)", desc: "Solicitação de turmas no SIGAA para 2027.2 (processamento nos dias 05 e 06/08)." },
  { inicio: "2027-08-02", fim: "2027-09-03", semestre: "2027.2", titulo: "Suspensão de Programa 2027.2", desc: "Prazo para trancar o semestre 2027.2 por completo." },
  { inicio: "2027-08-06", fim: "2027-08-27", semestre: "2027.2", titulo: "Trancamento de Matrícula em Turmas 2027.2", desc: "Prazo no SIGAA para trancar disciplinas isoladas em 2027.2." },
  { inicio: "2027-08-09", fim: "2027-08-09", semestre: "2027.2", titulo: "Início das Aulas 2027.2 (Sede)", desc: "Primeiro dia letivo do semestre 2027.2 na Sede (101 dias letivos previstos)." },
  { inicio: "2027-08-09", fim: "2027-08-10", semestre: "2027.2", titulo: "Rematrícula 2027.2 (Ajustes no SIGAA)", desc: "Ajuste de matrícula no SIGAA (processamento nos dias 12 e 13/08)." },
  { inicio: "2027-08-13", fim: "2027-08-13", semestre: "2027.2", titulo: "Matrícula Extraordinária 2027.2", desc: "Vagas residuais por ordem imediata de chegada no SIGAA." },
  { inicio: "2027-10-08", fim: "2027-10-08", semestre: "2027.2", titulo: "Prazo Final: Aproveitamento de Estudos 2027.2", desc: "Data limite para solicitar equivalência/aproveitamento de disciplinas." },
  { inicio: "2027-11-19", fim: "2027-11-19", semestre: "2027.2", titulo: "Prazo Final: Atividades Autônomas 2027.2", desc: "Data limite para submeter horas complementares em 2027.2." },
  { inicio: "2027-12-11", fim: "2027-12-11", semestre: "2027.2", titulo: "Término das Aulas 2027.2 e Limite TCC / ESO", desc: "Encerramento das aulas de 2027.2 e prazo limite de defesa de TCC e relatório de estágio." },
  { inicio: "2027-12-13", fim: "2027-12-17", semestre: "2027.2", titulo: "Provas Finais 2027.2", desc: "Semana de avaliações finais do semestre 2027.2." }
];

const feriados2027Sede = [
  { data: "01/01 (Sex)", nome: "Confraternização Universal", tipo: "Feriado Nacional", impacto: "Recesso acadêmico" },
  { data: "08 a 10/02 (Seg–Qua)", nome: "Carnaval e Quarta-feira de Cinzas", tipo: "Ponto Facultativo / Feriado", impacto: "Antes do início de 2027.1" },
  { data: "06/03 (Sáb)", nome: "Data Magna de Pernambuco", tipo: "Feriado Estadual", impacto: "Antes do início de 2027.1" },
  { data: "26/03 (Sex)", nome: "Paixão de Cristo", tipo: "Feriado Nacional", impacto: "Sem aula na sexta (2027.1)" },
  { data: "21/04 (Qua)", nome: "Tiradentes", tipo: "Feriado Nacional", impacto: "Sem aula na quarta (2027.1)" },
  { data: "01/05 (Sáb)", nome: "Dia Mundial do Trabalho", tipo: "Feriado Nacional", impacto: "Sem atividades no sábado (2027.1)" },
  { data: "27/05 (Qui)", nome: "Corpus Christi", tipo: "Ponto Facultativo", impacto: "Ponto facultativo (2027.1)" },
  { data: "24/06 (Qui)", nome: "São João", tipo: "Feriado Regional (Recife)", impacto: "Sem aula na quinta (2027.1)" },
  { data: "16/07 (Sex)", nome: "Nossa Senhora do Carmo", tipo: "Feriado Municipal (Recife)", impacto: "Cai dentro da semana de Provas Finais de 2027.1" },
  { data: "07/09 (Ter)", nome: "Independência do Brasil", tipo: "Feriado Nacional", impacto: "Sem aula na terça (2027.2)" },
  { data: "12/10 (Ter)", nome: "Nossa Senhora Aparecida", tipo: "Feriado Nacional", impacto: "Sem aula na terça (2027.2)" },
  { data: "15/10 (Sex)", nome: "Dia do(a) Professor(a)", tipo: "Dia Letivo Normal", impacto: "Aulas e atividades acadêmicas MANTIDAS normalmente" },
  { data: "28/10 (Qui)", nome: "Dia do(a) Servidor(a) Público(a)", tipo: "Ponto Facultativo (Lei 8.112)", impacto: "Ponto facultativo (2027.2)" },
  { data: "02/11 (Ter)", nome: "Finados", tipo: "Feriado Nacional", impacto: "Sem aula na terça (2027.2)" },
  { data: "15/11 (Seg)", nome: "Proclamação da República", tipo: "Feriado Nacional", impacto: "Sem aula na segunda (2027.2)" },
  { data: "20/11 (Sáb)", nome: "Consciência Negra", tipo: "Feriado Nacional", impacto: "Sem atividades no sábado (2027.2)" },
  { data: "08/12 (Qua)", nome: "Nossa Senhora da Conceição", tipo: "Feriado Municipal (Recife)", impacto: "Sem aula na quarta (2027.2)" },
  { data: "24/12 e 31/12 (Sex)", nome: "Vésperas de Natal e Ano Novo", tipo: "Ponto Facultativo (após 13h)", impacto: "Recesso de fim de ano" },
  { data: "25/12 (Sáb)", nome: "Natal", tipo: "Feriado Nacional", impacto: "Recesso de fim de ano" }
];

const regrasCEPE744 = [
  {
    titulo: "🎯 Diferença entre Matrícula Regular, Rematrícula e Extraordinária (Arts. 234–244)",
    texto: `1. **Matrícula Regular:** Você solicita as turmas no SIGAA; ao fim do prazo ocorre o **processamento** por prioridade e IEA (não importa quem clicou primeiro).
2. **Rematrícula:** Fase de ajuste para trocar horários ou tentar vagas remanescentes; também passa por processamento.
3. **Matrícula Extraordinária:** Preenchimento **imediato por ordem de clique** (sem processamento).
   ⚠️ *Restrições da Extraordinária:* Não permite trancar/substituir turmas já deferidas e **não aceita disciplinas com correquisito** (ex.: Programação I + Lab Programação I).`
  },
  {
    titulo: "🏆 Ordem de Prioridade nas Vagas do SIGAA (Art. 235)",
    texto: `O SIGAA distribui as vagas nesta ordem exata:
1. **Nivelado:** Obrigatória do seu período atual exato.
2. **Concluinte:** Provável formando no semestre.
3. **Em Recuperação:** Obrigatória atrasada (de períodos anteriores) ou optativa.
4. **Adiantando:** Obrigatória de períodos futuros.
5. **Eletiva:** Disciplina fora da matriz do seu curso.

**Critérios de desempate dentro do mesmo grupo:**
1º Quem **nunca** trancou nem reprovou por falta na disciplina;
2º Maior **IEA** (Índice de Eficiência Acadêmica).`
  },
  {
    titulo: "🔓 Quebra / Flexibilização de Pré-Requisito (Art. 52)",
    texto: `Você pode cursar uma disciplina **junto** com seu pré-requisito se cumprir **todos** estes critérios:
• Já ter cursado o pré-requisito nos **últimos 2 semestres letivos**;
• Não ter reprovado por falta e ter obtido **média ≥ 3,0** nele;
• A disciplina desejada ser **obrigatória**;
• Usar esse recurso para **no máximo 1 disciplina** no semestre (e apenas 1 vez na vida para aquela mesma cadeira).

🎓 **Exceção de Concluinte:** Se faltar apenas essa cadeia de pré-requisito para você **se formar no semestre**, você pode cursá-las juntas **mesmo sem nunca ter cursado o pré-requisito antes**.`
  },
  {
    titulo: "🔗 Regra de Correquisito (Art. 51)",
    texto: `Correquisitos são componentes que devem ser cursados **simultaneamente** no mesmo semestre (ex.: *Programação I* + *Lab Programação I*), salvo se você já tiver sido aprovado em um deles anteriormente.
• Não é possível se matricular em apenas um deles sozinho (nem na Matrícula Extraordinária).
• Se você **trancar** um dos componentes durante o semestre, o SIGAA cancela/tranca automaticamente o correquisito vinculado.`
  },
  {
    titulo: "⏱️ Limites de Carga Horária Semanal (Art. 233)",
    texto: `• **Cursos Noturnos (LCC):** máximo de **28h semanais** *(equivale a 7 disciplinas de 4h/sem, ou 14 blocos na grade)*.
• **Cursos Vespertinos/Matutinos (BCC):** máximo de **36h semanais** *(equivale a 9 disciplinas de 4h/sem, ou 18 blocos)*.
• **Mínimo por semestre:** equivalente a pelo menos **2 disciplinas obrigatórias/optativas** da matriz (salvo concluintes que precisem de menos para finalizar o curso).
• Ultrapassar o teto semanal exige anuência formal da Coordenação do Curso.`
  },
  {
    titulo: "🕒 Horários dos Blocos — Tarde vs. Noite (Anexo I e Art. 57)",
    texto: `**Turno da Manhã / Tarde (BCC — 60 min/aula):**
• **M23:** 08h00 às 10h00 | **M45:** 10h00 às 12h00
• **T23:** 14h00 às 16h00 | **T45:** 16h00 às 18h00

**Turno da Noite (LCC — 50 min/aula, Art. 57):**
• **N12:** 18h30 às 20h10 *(1h40)*
• **N34:** 20h10 às 21h50 *(1h40)*
*(No turno noturno, a diferença dos 10 minutos por aula é compensada ao longo do semestre de 101–102 dias letivos para fechar os múltiplos exatos de 15h/30h/60h).*`
  },
  {
    titulo: "📝 Notas, Aprovação por Média e 3ª VA (Arts. 136–142)",
    texto: `• **Aprovação Direta (por média):** Você passa direto se obtiver **média ≥ 7,0** considerando as **2 maiores notas** entre **1ª VA, 2ª VA e 3ª VA** (com ≥ 75% de frequência).
• **3ª VA (Reposição / Substitutiva):**
  – Quem faltou à 1ª ou 2ª VA faz a 3ª VA para compor as duas notas;
  – Quem já fez as duas primeiras provas **também pode fazer a 3ª VA** para substituir a menor nota e tentar alcançar média 7,0 (ou melhorar a média para a Final);
  – *Requisito:* ter realizado **pelo menos 1** das duas primeiras avaliações.`
  },
  {
    titulo: "🎯 Regras da Prova Final (Arts. 141–144)",
    texto: `• **Quem vai para a Final:** Alunos com frequência ≥ 75% e média parcial entre **3,0 e 6,9**. *(Média < 3,0 reprova direto).*
• **Cálculo de aprovação:** **(Média Parcial + Nota da Final) ÷ 2 ≥ 5,0**. *(Ex.: se sua média parcial for 5,0, você precisa tirar pelo menos 5,0 na Final).*
• ⚠️ **Importante:** A Prova Final **NÃO tem reposição/segunda chamada** se você faltar!
• 📅 **Datas em 2027:** 12 a 19/07/2027 (2027.1) e 13 a 17/12/2027 (2027.2).`
  },
  {
    titulo: "📋 Frequência, Limite de Faltas e Atestado Médico (Arts. 137 e 145)",
    texto: `• **Frequência mínima:** **75% de presença** (você pode faltar até **25%** da carga horária total — cerca de 15h em uma cadeira de 60h, equivalente a ~7 a 8 encontros duplos).
• **Atestado médico comum NÃO abona falta!** Os 25% de margem já existem para cobrir imprevistos pontuais.
• **Exceções legais (Regime de Exercícios Domiciliares — Art. 146):** Apenas em casos previstos em lei (gestação a partir do 8º mês, doenças infectocontagiosas/incapacitantes prolongadas ≥ 15 dias, serviço militar ou guarda religiosa), mediante pedido formal com laudo.`
  },
  {
    titulo: "⏸️ Trancamento de Disciplina vs. Suspensão de Programa (Arts. 247–252)",
    texto: `**1. Trancamento em Turma (disciplina isolada):**
• **2027.1:** 05/03 a 29/03/2027 | **2027.2:** 06/08 a 27/08/2027
• Não afeta a média do IEA, mas **conta como 1 insucesso** naquela obrigatória (máximo de 2 trancamentos na mesma cadeira).

**2. Suspensão de Programa (trancamento do semestre inteiro):**
• **2027.1:** 01/03 a 02/04/2027 | **2027.2:** 02/08 a 03/09/2027
• Limite máximo de **4 semestres** ao longo do curso (calouros do 1º período só podem suspender por motivo de força maior comprovado).`
  },
  {
    titulo: "⚠️ R.O.D.A. e Cancelamento de Programa / Jubilamento (Arts. 321 e 330)",
    texto: `• **3 insucessos** (reprovação por nota, falta ou trancamento) na **mesma disciplina obrigatória** → Você entra no **R.O.D.A.** (Regime de Observação de Desempenho Acadêmico). Sua matrícula precisa de aval da Coordenação, mas você ganha **bônus de 100% no IEA** na disputa por vaga nessa cadeira.
• **4 insucessos** na **mesma disciplina obrigatória** → **Cancelamento de Programa** (desligamento).
• Também gera cancelamento: abandono (não se matricular no semestre), reprovar em todas as cadeiras por 2 semestres seguidos sem justificativa ou estourar o prazo máximo de integralização.`
  },
  {
    titulo: "🎓 Atividades Autônomas (120h) e Extensão — ACE (Arts. 23 e 28)",
    texto: `• **Atividades Autônomas (Horas Complementares):** Licenciaturas exigem no mínimo **120 horas** (monitoria, PIBIC, eventos, cursos, projetos, representação estudantil).
  – *Prazos finais de envio em 2027:* **24/06/2027** (2027.1) e **19/11/2027** (2027.2).
• **Extensão (ACE):** Todos os currículos atualizados exigem no mínimo **10% da carga horária total do curso** em Atividades Curriculares de Extensão (ações com impacto direto na comunidade externa à UFRPE).`
  },
  {
    titulo: "🔄 Equivalência e Aproveitamento de Estudos (Arts. 266–275)",
    texto: `• **Entre LCC e BCC:** Disciplinas previstas como equivalentes no PPC são sincronizadas automaticamente aqui no planejador (e reconhecidas via equivalência na coordenação caso tenham códigos distintos e ≥ 75% de compatibilidade de ementa e carga horária).
• **De outra IES / curso anterior:** Solicita-se **Incorporação de Estudos** no SIGAA anexando histórico e ementas autenticadas.
• **Prazos limites em 2027:** **28/05/2027** (2027.1) e **08/10/2027** (2027.2).`
  },
  {
    titulo: "🎓 TCC, Estágio Supervisionado (ESO) e Colação de Grau",
    texto: `• **Prazo limite de defesa de TCC e entrega de relatório de ESO:**
  – **2027.1:** até **10/07/2027** *(último dia de aula)*
  – **2027.2:** até **11/12/2027** *(último dia de aula)*
• Para **colar grau**, além das disciplinas obrigatórias, optativas, TCC e ESO aprovados, é indispensável ter integralizado as **Atividades Autônomas**, a carga de **Extensão (ACE)** e estar regular com o **ENADE** (quando convocado).`
  },
  {
    titulo: "📊 IEA — Índice de Eficiência Acadêmica (Art. 312)",
    texto: `O **IEA** é o coeficiente oficial de desempenho do aluno na UFRPE. Ele pondera suas notas finais pela carga horária das disciplinas e penaliza reprovações e trancamentos excessivos.
• **Impacto direto:** Desempate nas vagas de matrícula no SIGAA e seleção para bolsas de **Monitoria, PIBIC, PIBID, Residência Pedagógica e Extensão**.`
  }
];

/* ===============================
   CONTROLES DE TEMA, CURSO E MODO
=============================== */
const temaSalvo = localStorage.getItem("temaGrade");
const btnTema = document.getElementById("btn-tema");
if (temaSalvo === "dark") {
  document.body.classList.add("dark-mode");
  if (btnTema) btnTema.innerText = "☀️ Modo Claro";
}

function toggleTema() {
  const isDark = document.body.classList.toggle("dark-mode");
  localStorage.setItem("temaGrade", isDark ? "dark" : "light");
  if (btnTema) btnTema.innerText = isDark ? "☀️ Modo Claro" : "🌙 Modo Escuro";
}

let cursoAtual = localStorage.getItem("cursoGrade") || "lcc";
if (!cursosConfig[cursoAtual]) cursoAtual = "lcc";

function getDisciplinasAtuais() {
  return cursosConfig[cursoAtual].disciplinas;
}

function getMaxPeriodosAtuais() {
  return cursosConfig[cursoAtual].maxPeriodos;
}

if (localStorage.getItem("minhasConcluidas") && !localStorage.getItem("minhasConcluidas_lcc")) {
  localStorage.setItem("minhasConcluidas_lcc", localStorage.getItem("minhasConcluidas"));
}

function carregarConcluidasCurso(curso = cursoAtual) {
  return JSON.parse(localStorage.getItem(`minhasConcluidas_${curso}`)) || [];
}

function salvarConcluidasCurso(lista = concluidas, curso = cursoAtual) {
  localStorage.setItem(`minhasConcluidas_${curso}`, JSON.stringify(lista));
}

/* ===============================
   SINCRONIZAÇÃO DE EQUIVALÊNCIAS
=============================== */
function normalizarNome(str) {
  return (str || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
}

function saoEquivalentes(discA, discB) {
  const nomeA = normalizarNome(discA.n);
  const nomeB = normalizarNome(discB.n);
  if (nomeA === nomeB) return true;

  const equivA = (discA.equiv || []).map(normalizarNome);
  const equivB = (discB.equiv || []).map(normalizarNome);
  return equivA.includes(nomeB) || equivB.includes(nomeA) || equivA.some(eq => equivB.includes(eq));
}

function obterNomesEquivalentesOutroCurso(disciplina, cursoOrigem = cursoAtual) {
  const cursoDestino = cursoOrigem === "lcc" ? "bcc" : "lcc";
  return cursosConfig[cursoDestino].disciplinas
    .filter(dDest => saoEquivalentes(disciplina, dDest))
    .map(d => d.n);
}

function sincronizarEquivalencia(disciplinaOrigem, isConcluida, cursoOrigem = cursoAtual) {
  const cursoDestino = cursoOrigem === "lcc" ? "bcc" : "lcc";
  const listaDestino = cursosConfig[cursoDestino].disciplinas;
  let concluidasDestino = carregarConcluidasCurso(cursoDestino);
  let alterouDestino = false;
  let alterouGrade = false;

  const equivalentesNoDestino = listaDestino.filter(dDest => saoEquivalentes(disciplinaOrigem, dDest));

  equivalentesNoDestino.forEach(dDest => {
    const idx = concluidasDestino.indexOf(dDest.n);
    if (isConcluida) {
      if (idx === -1) {
        concluidasDestino.push(dDest.n);
        alterouDestino = true;
      }
      dDest.h.forEach(b => {
        if (usadas[b] === dDest.n) {
          delete usadas[b];
          alterouGrade = true;
        }
      });
    } else if (idx > -1) {
      concluidasDestino.splice(idx, 1);
      alterouDestino = true;
    }
  });

  if (alterouDestino) salvarConcluidasCurso(concluidasDestino, cursoDestino);
  if (alterouGrade) localStorage.setItem("minhaGrade", JSON.stringify(usadas));

  return equivalentesNoDestino.map(d => d.n);
}

function sincronizarBaseInicial() {
  ["lcc", "bcc"].forEach(curso => {
    const concluidasSalvas = carregarConcluidasCurso(curso);
    const listaCurso = cursosConfig[curso].disciplinas;
    concluidasSalvas.forEach(nome => {
      const discObj = listaCurso.find(d => d.n === nome);
      if (discObj) sincronizarEquivalencia(discObj, true, curso);
    });
  });
}

function aplicarInterfaceCurso() {
  const segLcc = document.getElementById("seg-lcc");
  const segBcc = document.getElementById("seg-bcc");
  const tituloCurso = document.getElementById("titulo-curso");

  if (segLcc) segLcc.classList.toggle("active", cursoAtual === "lcc");
  if (segBcc) segBcc.classList.toggle("active", cursoAtual === "bcc");
  if (tituloCurso) tituloCurso.innerText = cursosConfig[cursoAtual].titulo;
}

function selecionarCurso(novoCurso) {
  if (cursoAtual === novoCurso || !cursosConfig[novoCurso]) return;
  cursoAtual = novoCurso;
  localStorage.setItem("cursoGrade", cursoAtual);
  concluidas = carregarConcluidasCurso();

  aplicarInterfaceCurso();
  renderizarListaPeriodos();
  atualizarCelulas();
  atualizarContador();
  atualizarProgresso();

  const nomeCurso = cursoAtual === "bcc" ? "BCC (Tarde - 1º ao 5º período)" : "LCC (Noite - 1º ao 9º período)";
  mostrarAlerta(`Curso alterado para ${nomeCurso}.`, "sucesso");
}

let modoLivre = localStorage.getItem("modoLivre") === "true";

function aplicarInterfaceVersao() {
  const segGuiado = document.getElementById("seg-guiado");
  const segLivre = document.getElementById("seg-livre");
  const btnAuto = document.getElementById("btn-auto");

  if (segGuiado) segGuiado.classList.toggle("active", !modoLivre);
  if (segLivre) segLivre.classList.toggle("active", modoLivre);
  if (btnAuto) btnAuto.classList.toggle("oculta-btn", modoLivre);
}

function selecionarModo(livre) {
  if (modoLivre === livre) return;
  modoLivre = livre;
  localStorage.setItem("modoLivre", modoLivre);
  aplicarInterfaceVersao();

  renderizarListaPeriodos();
  atualizarCelulas();

  if (modoLivre) {
    mostrarAlerta("Modo Livre ativado: Pré-requisitos desativados.", "sucesso");
  } else {
    mostrarAlerta("Modo Guiado ativado: Regras de pré-requisitos ativas.", "sucesso");
  }
}

let alertaTimeout;
function mostrarAlerta(mensagem, tipo = "erro") {
  const alertaDiv = document.getElementById("alerta");
  alertaDiv.innerText = mensagem;
  alertaDiv.classList.toggle("sucesso", tipo === "sucesso");
  alertaDiv.classList.remove("oculta");

  clearTimeout(alertaTimeout);
  alertaTimeout = setTimeout(() => alertaDiv.classList.add("oculta"), 3800);
}

/* ===============================
   ESTADO E CONSTRUÇÃO DA TABELA
=============================== */
let usadas = JSON.parse(localStorage.getItem("minhaGrade")) || {};
sincronizarBaseInicial();
let concluidas = carregarConcluidasCurso();
let atividades = JSON.parse(localStorage.getItem("minhasAtividades")) || {};

const gradeBody = document.querySelector("#grade tbody");
const domMap = new Map();

ordemHorarios.forEach((codigo, idx) => {
  const tr = gradeBody.insertRow();

  if (idx === 0) {
    const tdTurno = tr.insertCell();
    tdTurno.rowSpan = 2;
    tdTurno.className = "turno-cell turno-manha";
    tdTurno.innerText = "Manhã";
  } else if (idx === 2) {
    const tdTurno = tr.insertCell();
    tdTurno.rowSpan = 2;
    tdTurno.className = "turno-cell turno-tarde";
    tdTurno.innerText = "Tarde";
  } else if (idx === 4) {
    const tdTurno = tr.insertCell();
    tdTurno.rowSpan = 2;
    tdTurno.className = "turno-cell turno-noite";
    tdTurno.innerText = "Noite";
  }

  const tdHorario = tr.insertCell();
  tdHorario.className = "horario-cell";
  tdHorario.innerHTML = `${horarios[codigo]}<small>${codigo}</small>`;

  dias.forEach((_, diaIdx) => {
    const td = tr.insertCell();
    td.dataset.bloco = `${diaIdx + 2}${codigo}`;
  });
});

/* ===============================
   TOOLTIP CUSTOMIZADO FLUTUANTE
=============================== */
const tooltipEl = document.getElementById("custom-tooltip");

function mostrarTooltip(d, event) {
  if (!tooltipEl) return;

  const ch = d.h.length * 30;
  const outroCursoSigla = cursoAtual === "lcc" ? "BCC" : "LCC";
  const equivs = obterNomesEquivalentesOutroCurso(d);

  let html = `
    <div class="tt-header">
      <div class="tt-title">${d.n}</div>
      <div class="tt-meta">${d.p}º Período • ${ch}h (${d.h.join(" / ")})</div>
    </div>
  `;

  if (d.req && d.req.length > 0) {
    const tags = d.req.map(r => {
      const pago = concluidas.includes(r);
      return `<span class="tt-tag ${pago ? "ok" : ""}">${pago ? "✔ " : ""}${r}</span>`;
    }).join("");
    html += `
      <div class="tt-section">
        <span class="tt-label req">🔒 Pré-requisitos</span>
        <div class="tt-tags">${tags}</div>
      </div>
    `;
  }

  if (d.coreq && d.coreq.length > 0) {
    const tags = d.coreq.map(c => `<span class="tt-tag">${c}</span>`).join("");
    html += `
      <div class="tt-section">
        <span class="tt-label coreq">🔗 Correquisitos</span>
        <div class="tt-tags">${tags}</div>
      </div>
    `;
  }

  if (equivs.length > 0) {
    const tags = equivs.map(eq => `<span class="tt-tag ok">${eq}</span>`).join("");
    html += `
      <div class="tt-section">
        <span class="tt-label equiv">🔄 Equivalente no ${outroCursoSigla}</span>
        <div class="tt-tags">${tags}</div>
      </div>
    `;
  }

  tooltipEl.innerHTML = html;
  tooltipEl.classList.remove("oculta");
  posicionarTooltip(event);
}

function posicionarTooltip(event) {
  if (!tooltipEl || tooltipEl.classList.contains("oculta")) return;
  const offset = 14;
  const rect = tooltipEl.getBoundingClientRect();

  let left = event.clientX + offset;
  let top = event.clientY + offset;

  if (left + rect.width > window.innerWidth - 12) {
    left = event.clientX - rect.width - offset;
  }
  if (top + rect.height > window.innerHeight - 12) {
    top = event.clientY - rect.height - offset;
  }

  tooltipEl.style.left = `${Math.max(12, left)}px`;
  tooltipEl.style.top = `${Math.max(12, top)}px`;
}

function esconderTooltip() {
  if (tooltipEl) tooltipEl.classList.add("oculta");
}

/* ===============================
   MOTOR DE PRÉ-REQUISITOS
=============================== */
function checarRequisitos(d) {
  if (modoLivre) {
    return { liberadaReq: true, liberadaCoreq: true, liberadaTotal: true, msgErro: "" };
  }

  let liberadaReq = true;
  let liberadaCoreq = true;
  let msgErro = "";

  if (d.req && !d.req.every(r => concluidas.includes(r))) {
    liberadaReq = false;
    msgErro = `🔒 Bloqueado! Pré-requisitos pendentes: ${d.req.join(" e ")}`;
  }

  if (d.coreq && !d.coreq.every(c => concluidas.includes(c) || Object.values(usadas).includes(c))) {
    liberadaCoreq = false;
    if (!msgErro) msgErro = `🔗 Bloqueado! Curse junto (ou conclua antes): ${d.coreq.join(" e ")}`;
  }

  return { liberadaReq, liberadaCoreq, liberadaTotal: liberadaReq && liberadaCoreq, msgErro };
}

/* ===============================
   SIMULADOR DE PREVISÃO DE FORMATURA & CAMINHO CRÍTICO (DAG)
=============================== */
function obterSemestreAtualInfo() {
  const agora = new Date();
  const ano = agora.getFullYear();
  const semestre = agora.getMonth() < 6 ? 1 : 2;
  return { ano, semestre };
}

function avancarSemestre(info, passos) {
  let { ano, semestre } = info;
  for (let i = 0; i < passos; i++) {
    if (semestre === 1) {
      semestre = 2;
    } else {
      semestre = 1;
      ano += 1;
    }
  }
  return { ano, semestre, label: `${ano}.${semestre}` };
}

function calcularPesosCaminhoCritico(listaDisciplinas) {
  const mapaFilhos = new Map();
  listaDisciplinas.forEach(d => mapaFilhos.set(d.n, []));

  listaDisciplinas.forEach(d => {
    (d.req || []).forEach(reqNome => {
      if (mapaFilhos.has(reqNome)) {
        mapaFilhos.get(reqNome).push(d.n);
      }
    });
  });

  const memo = new Map();

  function dfs(nome) {
    if (memo.has(nome)) return memo.get(nome);
    const filhos = mapaFilhos.get(nome) || [];
    if (filhos.length === 0) {
      const res = { profundidade: 1, trilha: [nome] };
      memo.set(nome, res);
      return res;
    }

    let melhorFilho = { profundidade: 0, trilha: [] };
    filhos.forEach(f => {
      const sub = dfs(f);
      if (sub.profundidade > melhorFilho.profundidade) {
        melhorFilho = sub;
      }
    });

    const res = {
      profundidade: 1 + melhorFilho.profundidade,
      trilha: [nome, ...melhorFilho.trilha]
    };
    memo.set(nome, res);
    return res;
  }

  listaDisciplinas.forEach(d => dfs(d.n));
  return memo;
}

function obterDisciplinasEmCursoMapeadas(listaAtual, pagasSimuladas) {
  const nomesBrutosGrade = Array.from(new Set(Object.values(usadas)));
  const mapeadas = [];

  nomesBrutosGrade.forEach(nomeGrade => {
    const direta = listaAtual.find(d => d.n === nomeGrade);
    if (direta && !pagasSimuladas.has(direta.n) && !mapeadas.some(m => m.nome === direta.n)) {
      mapeadas.push({ nome: direta.n, original: nomeGrade, viaEquivalencia: false });
      return;
    }

    const objOutroCurso = todasDisciplinas.find(d => d.n === nomeGrade);
    if (objOutroCurso) {
      const equivNoCursoAtual = listaAtual.find(d => saoEquivalentes(d, objOutroCurso));
      if (equivNoCursoAtual && !pagasSimuladas.has(equivNoCursoAtual.n) && !mapeadas.some(m => m.nome === equivNoCursoAtual.n)) {
        mapeadas.push({
          nome: equivNoCursoAtual.n,
          original: nomeGrade,
          viaEquivalencia: true
        });
      }
    }
  });

  return mapeadas;
}

function executarSimulacao(disciplinaReprovada = "", limitePorSemestre = 6) {
  const listaAtual = getDisciplinasAtuais();
  const pesosCriticos = calcularPesosCaminhoCritico(listaAtual);
  const baseSemestre = obterSemestreAtualInfo();

  const pagasSimuladas = new Set(
    concluidas.filter(nome => listaAtual.some(d => d.n === nome))
  );

  const mapeadasGrade = obterDisciplinasEmCursoMapeadas(listaAtual, pagasSimuladas);
  const nomesNaGradeAtual = mapeadasGrade.map(m => m.nome);

  const aprovadasNoSemestre0 = nomesNaGradeAtual.filter(n => n !== disciplinaReprovada);
  const semestresTimeline = [];

  if (mapeadasGrade.length > 0) {
    semestresTimeline.push({
      titulo: `${baseSemestre.ano}.${baseSemestre.semestre} (Em curso)`,
      atual: true,
      disciplinas: mapeadasGrade.map(item => ({
        nome: item.viaEquivalencia ? `${item.nome} (via ${item.original})` : item.nome,
        nomeBase: item.nome,
        peso: (pesosCriticos.get(item.nome)?.profundidade) || 1,
        reprovadaSim: item.nome === disciplinaReprovada
      }))
    });
  }

  aprovadasNoSemestre0.forEach(n => pagasSimuladas.add(n));

  let pendentes = listaAtual.filter(d => !pagasSimuladas.has(d.n));
  let passosFuturos = 0;
  const maxIteracoes = 20;

  while (pendentes.length > 0 && passosFuturos < maxIteracoes) {
    passosFuturos++;
    const infoSem = avancarSemestre(baseSemestre, passosFuturos);

    const elegiveis = pendentes.filter(d => {
      if (passosFuturos === 1 && d.n === disciplinaReprovada && nomesNaGradeAtual.length === 0) {
        return false;
      }
      return (d.req || []).every(r => pagasSimuladas.has(r));
    });

    elegiveis.sort((a, b) => {
      const pesoA = pesosCriticos.get(a.n)?.profundidade || 1;
      const pesoB = pesosCriticos.get(b.n)?.profundidade || 1;
      if (pesoB !== pesoA) return pesoB - pesoA;
      return a.p - b.p;
    });

    const escolhidasNoSemestre = [];
    const blocosOcupados = new Set();

    for (const cand of elegiveis) {
      if (escolhidasNoSemestre.length >= limitePorSemestre) break;
      if (escolhidasNoSemestre.some(x => x.n === cand.n)) continue;

      const coreqsPendentes = (cand.coreq || [])
        .map(cNome => pendentes.find(x => x.n === cNome))
        .filter(Boolean)
        .filter(cObj => !pagasSimuladas.has(cObj.n) && !escolhidasNoSemestre.some(x => x.n === cObj.n));

      const grupoParaEncaixar = [cand, ...coreqsPendentes];

      if (escolhidasNoSemestre.length + grupoParaEncaixar.length > limitePorSemestre) continue;

      const todosReqOk = grupoParaEncaixar.every(item =>
        (item.req || []).every(r => pagasSimuladas.has(r))
      );
      if (!todosReqOk) continue;

      const blocosGrupo = grupoParaEncaixar.flatMap(item => item.h);
      const temChoque = blocosGrupo.some(b => blocosOcupados.has(b)) || new Set(blocosGrupo).size !== blocosGrupo.length;
      if (temChoque) continue;

      grupoParaEncaixar.forEach(item => {
        escolhidasNoSemestre.push(item);
        item.h.forEach(b => blocosOcupados.add(b));
      });
    }

    if (escolhidasNoSemestre.length === 0) break;

    escolhidasNoSemestre.forEach(item => pagasSimuladas.add(item.n));
    pendentes = listaAtual.filter(d => !pagasSimuladas.has(d.n));

    semestresTimeline.push({
      titulo: infoSem.label,
      atual: false,
      disciplinas: escolhidasNoSemestre.map(item => ({
        nome: item.n,
        nomeBase: item.n,
        peso: (pesosCriticos.get(item.n)?.profundidade) || 1,
        reprovadaSim: false
      }))
    });
  }

  const naoConcluidas = listaAtual.filter(d => !concluidas.includes(d.n));
  let maiorTrilhaCritica = [];
  naoConcluidas.forEach(d => {
    const info = pesosCriticos.get(d.n);
    if (info && info.trilha.length > maiorTrilhaCritica.length) {
      maiorTrilhaCritica = info.trilha;
    }
  });

  const semestreConclusao = passosFuturos === 0 && nomesNaGradeAtual.length === 0
    ? "Concluído! 🏆"
    : avancarSemestre(baseSemestre, passosFuturos).label;

  return {
    totalRestantes: naoConcluidas.length,
    emCursoCount: nomesNaGradeAtual.length,
    passosFuturos,
    semestreBase: `${baseSemestre.ano}.${baseSemestre.semestre}`,
    semestreConclusao,
    maiorTrilhaCritica,
    semestresTimeline,
    pesosCriticos,
    nomesNaGradeAtual
  };
}

function abrirModalPrevisao() {
  const modal = document.getElementById("modal-previsao");
  const selectRep = document.getElementById("sim-reprovacao");
  if (!modal || !selectRep) return;

  const listaAtual = getDisciplinasAtuais();
  const pagasSet = new Set(concluidas);
  const nomesNaGrade = obterDisciplinasEmCursoMapeadas(listaAtual, pagasSet).map(m => m.nome);

  const liberadas = listaAtual
    .filter(d => !concluidas.includes(d.n) && !nomesNaGrade.includes(d.n) && checarRequisitos(d).liberadaReq)
    .map(d => d.n);

  let optionsHtml = `<option value="">Nenhuma (cenário ideal de aprovação)</option>`;
  if (nomesNaGrade.length > 0) {
    optionsHtml += `<optgroup label="Disciplinas na Grade Atual (Em curso)">`;
    nomesNaGrade.forEach(n => {
      optionsHtml += `<option value="${n}">Reprovar: ${n}</option>`;
    });
    optionsHtml += `</optgroup>`;
  }
  if (liberadas.length > 0) {
    optionsHtml += `<optgroup label="Próximas Disciplinas Disponíveis">`;
    liberadas.forEach(n => {
      optionsHtml += `<option value="${n}">Reprovar: ${n}</option>`;
    });
    optionsHtml += `</optgroup>`;
  }

  selectRep.innerHTML = optionsHtml;
  modal.classList.remove("oculta");
  atualizarSimulacaoPrevisao();
}

function fecharModalPrevisao() {
  const modal = document.getElementById("modal-previsao");
  if (modal) modal.classList.add("oculta");
}

function fecharModalFora(event) {
  if (event.target && event.target.id === "modal-previsao") {
    fecharModalPrevisao();
  }
}

function atualizarSimulacaoPrevisao() {
  const selectRep = document.getElementById("sim-reprovacao");
  const selectLim = document.getElementById("sim-limite");
  const discReprovada = selectRep ? selectRep.value : "";
  const limite = selectLim ? parseInt(selectLim.value, 10) : 6;

  const baseline = executarSimulacao("", limite);
  const cenario = discReprovada ? executarSimulacao(discReprovada, limite) : baseline;

  document.getElementById("kpi-restantes").innerText = cenario.totalRestantes;
  document.getElementById("kpi-em-curso").innerText = `${cenario.emCursoCount} na grade atual`;
  document.getElementById("kpi-semestres").innerText = cenario.passosFuturos;
  document.getElementById("kpi-formatura").innerText = cenario.semestreConclusao;
  document.getElementById("kpi-semestre-base").innerText = `Base: ${cenario.semestreBase}`;
  document.getElementById("kpi-gargalos").innerText = cenario.maiorTrilhaCritica.length;

  const banner = document.getElementById("sim-impacto-banner");
  if (discReprovada) {
    const diffSemestres = cenario.passosFuturos - baseline.passosFuturos;
    banner.classList.remove("oculta", "atraso", "absorvido");
    if (diffSemestres > 0) {
      banner.classList.add("atraso");
      banner.innerText = `⚠️ Impacto Crítico: Reprovar "${discReprovada}" atrasa sua formatura em +${diffSemestres} semestre(s) (de ${baseline.semestreConclusao} para ${cenario.semestreConclusao}).`;
    } else {
      banner.classList.add("absorvido");
      banner.innerText = `✅ Sem Atraso Final: Reprovar "${discReprovada}" não altera a previsão de formatura (${cenario.semestreConclusao}), pois o prazo é segurado por outra trilha crítica.`;
    }
  } else {
    banner.classList.add("oculta");
  }

  const trilhaEl = document.getElementById("critico-trilha");
  const tamanhoEl = document.getElementById("critico-tamanho");
  const setEmCurso = new Set(cenario.nomesNaGradeAtual);

  if (cenario.maiorTrilhaCritica.length === 0) {
    tamanhoEl.innerText = "Curso 100% concluído!";
    trilhaEl.innerHTML = `<span class="critico-node">🎉 Todas as disciplinas foram concluídas!</span>`;
  } else {
    tamanhoEl.innerText = `Cadeia mínima de ${cenario.maiorTrilhaCritica.length} semestre(s)`;
    trilhaEl.innerHTML = cenario.maiorTrilhaCritica
      .map((nome, idx) => {
        const emCurso = setEmCurso.has(nome);
        const nodeHtml = `<span class="critico-node ${emCurso ? "em-curso" : ""}">${nome}${emCurso ? " (em curso)" : ""}</span>`;
        return idx < cenario.maiorTrilhaCritica.length - 1
          ? `${nodeHtml}<span class="critico-arrow">→</span>`
          : nodeHtml;
      })
      .join("");
  }

  const timelineEl = document.getElementById("timeline-grid");
  const setCritico = new Set(cenario.maiorTrilhaCritica);

  if (cenario.semestresTimeline.length === 0) {
    timelineEl.innerHTML = `<p class="section-hint">Nenhuma disciplina pendente para simular.</p>`;
  } else {
    timelineEl.innerHTML = cenario.semestresTimeline.map(sem => {
      const chSemestre = sem.disciplinas.length * 60;
      const itensHtml = sem.disciplinas.map(item => {
        const nomeChecagem = item.nomeBase || item.nome;
        const ehGargalo = setCritico.has(nomeChecagem);
        const tag = item.reprovadaSim
          ? `<span class="tag-gargalo" style="background:var(--danger-soft);color:#ef4444;">Reprovada</span>`
          : ehGargalo
            ? `<span class="tag-gargalo">Gargalo</span>`
            : "";
        return `<li class="semestre-item ${ehGargalo ? "critica" : ""}"><span>${item.nome}</span>${tag}</li>`;
      }).join("");

      return `
        <div class="semestre-card ${sem.atual ? "atual" : ""}">
          <div class="semestre-card-head">
            <strong>${sem.titulo}</strong>
            <span>${sem.disciplinas.length} disc. • ~${chSemestre}h</span>
          </div>
          <ul class="semestre-lista">${itensHtml}</ul>
        </div>
      `;
    }).join("");
  }
}

/* ===============================
   MODAL CALENDÁRIO 2027, REGRAS E CALCULADORA DE MÉDIA
=============================== */
function formatarDataCurtaBR(iso) {
  const [ano, mes, dia] = iso.split("-");
  return `${dia}/${mes}/${ano}`;
}

function formatarMarkdownSimples(texto) {
  return (texto || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.*?)\*/g, "<em>$1</em>");
}

function renderizarConteudoCalendario() {
  // 1. Contagem regressiva
  const countdownEl = document.getElementById("cal-countdown-bar");
  if (countdownEl) {
    const hojeIso = new Date().toISOString().slice(0, 10);
    const proximo = calendario2027Sede.find(ev => ev.fim >= hojeIso) || calendario2027Sede[0];
    const diffMs = new Date(`${proximo.inicio}T00:00:00`) - new Date();
    const diffDias = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
    const badgeTexto = diffDias > 0 ? `Faltam ${diffDias} dia(s)` : "Em andamento / Próximo marco";

    countdownEl.innerHTML = `
      <span>📌 <strong>Próximo marco (${proximo.semestre}):</strong> ${proximo.titulo} (${formatarDataCurtaBR(proximo.inicio)})</span>
      <span class="cal-countdown-badge">${badgeTexto}</span>
    `;
  }

  // 2. Painéis 2027.1 e 2027.2
  ["2027.1", "2027.2"].forEach(sem => {
    const panelId = sem === "2027.1" ? "cal-panel-2027-1" : "cal-panel-2027-2";
    const panel = document.getElementById(panelId);
    if (!panel) return;

    const eventos = calendario2027Sede.filter(e => e.semestre === sem);
    panel.innerHTML = eventos.map(ev => {
      const periodoTxt = ev.inicio === ev.fim
        ? formatarDataCurtaBR(ev.inicio)
        : `${ev.inicio.slice(8,10)}/${ev.inicio.slice(5,7)} a ${formatarDataCurtaBR(ev.fim)}`;
      return `
        <div class="cal-event-row">
          <div class="cal-event-date">${periodoTxt}</div>
          <div class="cal-event-info">
            <strong>${ev.titulo}</strong>
            <span>${ev.desc}</span>
          </div>
        </div>
      `;
    }).join("");
  });

  // 3. Painel Feriados
  const panelFeriados = document.getElementById("cal-panel-feriados");
  if (panelFeriados) {
    panelFeriados.innerHTML = feriados2027Sede.map(f => `
      <div class="cal-event-row">
        <div class="cal-event-date">${f.data}</div>
        <div class="cal-event-info">
          <strong>${f.nome} <em class="cal-tag-tipo">${f.tipo}</em></strong>
          <span>${f.impacto}</span>
        </div>
      </div>
    `).join("");
  }

  // 4. Painel Regras CEPE 744/2024
  const panelRegras = document.getElementById("cal-panel-regras");
  if (panelRegras) {
    panelRegras.innerHTML = regrasCEPE744.map(item => `
      <div class="cal-rule-card">
        <h4>${item.titulo}</h4>
        <div class="cal-rule-text">${formatarMarkdownSimples(item.texto)}</div>
      </div>
    `).join("");
  }
}

function abrirModalCalendario() {
  const modal = document.getElementById("modal-calendario");
  if (!modal) return;
  renderizarConteudoCalendario();
  modal.classList.remove("oculta");
}

function fecharModalCalendario() {
  const modal = document.getElementById("modal-calendario");
  if (modal) modal.classList.add("oculta");
}

function fecharModalCalendarioFora(event) {
  if (event.target && event.target.id === "modal-calendario") {
    fecharModalCalendario();
  }
}

function trocarAbaCalendario(aba) {
  document.querySelectorAll(".cal-tab").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.caltab === aba);
  });
  document.querySelectorAll(".cal-panel").forEach(panel => {
    panel.classList.toggle("active", panel.id === `cal-panel-${aba}`);
  });
}

function atualizarCalculadoraMedia() {
  const n1 = parseFloat(document.getElementById("calc-va1")?.value);
  const n2 = parseFloat(document.getElementById("calc-va2")?.value);
  const n3 = parseFloat(document.getElementById("calc-va3")?.value);
  const box = document.getElementById("calc-resultado-box");
  if (!box) return;

  const validas = [n1, n2, n3].filter(v => !isNaN(v) && v >= 0 && v <= 10);
  if (validas.length < 2) {
    box.className = "calc-result";
    box.innerHTML = "Preencha pelo menos duas notas válidas (entre 0 e 10) para calcular sua situação.";
    return;
  }

  validas.sort((a, b) => b - a);
  const media = (validas[0] + validas[1]) / 2;

  if (media >= 7.0) {
    box.className = "calc-result ok";
    box.innerHTML = `✅ <strong>Aprovado por média!</strong> Média das 2 maiores notas: <strong>${media.toFixed(2)}</strong> (≥ 7,0).`;
  } else if (media >= 3.0) {
    const precisa = Math.max(0, 10 - media);
    box.className = "calc-result warn";
    box.innerHTML = `⚠️ <strong>Prova Final!</strong> Sua média parcial é <strong>${media.toFixed(2)}</strong>. Você precisa tirar no mínimo <strong>${precisa.toFixed(2)}</strong> na Final para fechar com média 5,0 (com ≥ 75% de frequência).`;
  } else {
    box.className = "calc-result fail";
    box.innerHTML = `❌ <strong>Reprovado por média.</strong> Sua média parcial ficou em <strong>${media.toFixed(2)}</strong> (< 3,0), sem direito à Prova Final.`;
  }
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    fecharModalPrevisao();
    fecharModalCalendario();
  }
});

/* ===============================
   ATUALIZAÇÕES DE INTERFACE
=============================== */
function atualizarProgresso() {
  const listaAtual = getDisciplinasAtuais();
  const total = listaAtual.length;
  const feitas = concluidas.filter(nome => listaAtual.some(d => d.n === nome)).length;
  const porcentagem = Math.round((feitas / total) * 100) || 0;

  const barra = document.getElementById("barra-progresso");
  barra.style.width = `${porcentagem}%`;
  barra.innerText = `${porcentagem}% (${feitas}/${total})`;
}

function atualizarInsignias() {
  const maxP = getMaxPeriodosAtuais();
  const listaAtual = getDisciplinasAtuais();

  for (let p = 1; p <= maxP; p++) {
    const materiasDoPeriodo = listaAtual.filter(d => d.p === p);
    const periodoCompleto = materiasDoPeriodo.length > 0 && materiasDoPeriodo.every(d => concluidas.includes(d.n));

    const insigniaEl = document.getElementById(`insignia-p${p}`);
    if (insigniaEl) {
      insigniaEl.classList.toggle("conquistada", periodoCompleto);
      insigniaEl.title = periodoCompleto
        ? "Período 100% concluído!"
        : "Conclua todas as disciplinas deste período para desbloquear.";
    }
  }
}

function atualizarContador() {
  const disciplinasUnicas = new Set(Object.values(usadas));
  document.getElementById("contador").innerText = disciplinasUnicas.size;

  const totalHoras = Object.keys(usadas).length * 2;
  const limiteMax = cursosConfig[cursoAtual].limiteHorasSemanais;
  const cargaEl = document.getElementById("carga-horaria");
  const pillEl = document.getElementById("pill-carga-horaria");

  if (cargaEl) {
    cargaEl.innerText = `${totalHoras}h / ${limiteMax}h máx.`;
  }
  if (pillEl) {
    const excedeu = totalHoras > limiteMax;
    pillEl.classList.toggle("excedeu-limite", excedeu);
    if (excedeu) {
      pillEl.title = `⚠️ Atenção (Art. 233): Você ultrapassou o teto regulamentar de ${limiteMax}h/sem do ${cursosConfig[cursoAtual].sigla}. Exige aval da Coordenação.`;
    } else {
      pillEl.title = `Dentro do teto regulamentar do ${cursosConfig[cursoAtual].sigla} (${limiteMax}h/sem — Art. 233 CEPE 744/2024).`;
    }
  }
}

function removerDisciplinaDaGradePorNome(nome) {
  let removeu = false;
  for (const bloco in usadas) {
    if (usadas[bloco] === nome) {
      delete usadas[bloco];
      removeu = true;
    }
  }
  if (removeu) {
    localStorage.setItem("minhaGrade", JSON.stringify(usadas));
    atualizarCelulas();
    atualizarContador();
  }
}

function atualizarCelulas() {
  const celulasGrade = gradeBody.querySelectorAll("td[data-bloco]");

  celulasGrade.forEach(celula => {
    const bloco = celula.dataset.bloco;
    celula.innerHTML = "";
    celula.className = "";

    if (usadas[bloco]) {
      const nome = usadas[bloco];
      const dObj = getDisciplinasAtuais().find(d => d.n === nome && d.h.includes(bloco))
                || todasDisciplinas.find(d => d.n === nome);
      const classeGrupo = dObj ? `grupo-${dObj.g}` : "grupo-4";

      const divBloco = document.createElement("div");
      divBloco.className = `celula-bloco ${classeGrupo}`;
      divBloco.innerHTML = `
        <span>${nome}</span>
        <span class="bloco-codigo">${bloco}</span>
      `;

      const btnX = document.createElement("button");
      btnX.type = "button";
      btnX.className = "btn-remover-bloco";
      btnX.innerHTML = "×";
      btnX.title = "Remover disciplina da grade";
      btnX.onclick = (e) => {
        e.stopPropagation();
        removerDisciplinaDaGradePorNome(nome);
      };

      divBloco.appendChild(btnX);
      celula.appendChild(divBloco);
    } else if (atividades[bloco]) {
      const divAtiv = document.createElement("div");
      divAtiv.className = "celula-bloco atividade-extra";
      divAtiv.innerHTML = `
        <span>${atividades[bloco]}</span>
        <span class="bloco-codigo">Extra • ${bloco}</span>
      `;
      divAtiv.onclick = () => editarAtividade(bloco);
      celula.appendChild(divAtiv);
    } else {
      celula.className = "celula-vazia";
      celula.onclick = () => editarAtividade(bloco);
    }
  });

  domMap.forEach((div, d) => {
    const nomeEl = div.querySelector(".disc-nome");
    const reqStatus = checarRequisitos(d);
    const jaConcluida = concluidas.includes(d.n);
    const taSelecionada = d.h.every(b => usadas[b] === d.n);

    if (!reqStatus.liberadaTotal && !jaConcluida) {
      div.classList.add("bloqueada");
      nomeEl.innerText = `🔒 ${d.n}`;
    } else {
      div.classList.remove("bloqueada");
      nomeEl.innerText = d.n;
    }

    div.classList.toggle("selecionada", taSelecionada && !jaConcluida);
  });
}

function editarAtividade(codigo) {
  if (usadas[codigo]) return;
  const atual = atividades[codigo] || "";
  const texto = prompt(`Atividade extra para ${codigo} (deixe vazio para remover):`, atual);
  if (texto === null) return;
  if (texto.trim() === "") delete atividades[codigo];
  else atividades[codigo] = texto.trim();
  localStorage.setItem("minhasAtividades", JSON.stringify(atividades));
  atualizarCelulas();
}

/* ===============================
   ALGORITMO AUTO-COMPLETAR
=============================== */
function gerarGradeAutomatica() {
  const sigla = cursosConfig[cursoAtual].sigla;
  const limiteMax = cursosConfig[cursoAtual].limiteHorasSemanais;
  if (!confirm(`Preencher horários livres com as disciplinas disponíveis de ${sigla} (respeitando o teto de ${limiteMax}h/sem), priorizando os primeiros períodos?`)) {
    return;
  }

  let adicionadas = 0;
  const maxP = getMaxPeriodosAtuais();
  const listaAtual = getDisciplinasAtuais();

  for (let p = 1; p <= maxP; p++) {
    const disciplinasPeriodo = listaAtual.filter(d => d.p === p);
    for (const d of disciplinasPeriodo) {
      if (concluidas.includes(d.n)) continue;
      if (d.h.every(b => usadas[b] === d.n)) continue;
      if (!checarRequisitos(d).liberadaTotal) continue;
      if (d.h.some(b => usadas[b] || atividades[b])) continue;

      const horasPrevistas = (Object.keys(usadas).length + d.h.length) * 2;
      if (horasPrevistas > limiteMax) continue;

      d.h.forEach(b => usadas[b] = d.n);
      adicionadas++;
    }
  }

  if (adicionadas > 0) {
    localStorage.setItem("minhaGrade", JSON.stringify(usadas));
    atualizarCelulas();
    atualizarContador();
    mostrarAlerta(`✨ ${adicionadas} disciplina(s) encaixada(s) na sua grade!`, "sucesso");
  } else {
    mostrarAlerta("Nenhuma disciplina pôde ser encaixada (horários ocupados, teto de horas ou pré-requisitos pendentes).");
  }
}

/* ===============================
   AÇÕES DOS BOTÕES DA GRADE
=============================== */
function limparMaterias() {
  if (confirm("Remover apenas as disciplinas selecionadas na grade?")) {
    usadas = {};
    localStorage.removeItem("minhaGrade");
    atualizarCelulas();
    atualizarContador();
  }
}

function limparExtras() {
  if (confirm("Remover apenas as atividades extras manuais?")) {
    atividades = {};
    localStorage.removeItem("minhasAtividades");
    atualizarCelulas();
  }
}

function limparTudo() {
  if (confirm("ATENÇÃO: Isso apagará toda a grade, atividades extras e o progresso concluído (LCC e BCC). Continuar?")) {
    usadas = {};
    atividades = {};
    concluidas = [];

    localStorage.removeItem("minhaGrade");
    localStorage.removeItem("minhasAtividades");
    localStorage.removeItem("minhasConcluidas");
    localStorage.removeItem("minhasConcluidas_lcc");
    localStorage.removeItem("minhasConcluidas_bcc");

    renderizarListaPeriodos();
    atualizarCelulas();
    atualizarContador();
    atualizarProgresso();
  }
}

function baixarGrade() {
  const btnBaixar = document.getElementById("btn-baixar");
  const tabelaGrade = document.getElementById("grade");
  if (btnBaixar) btnBaixar.innerText = "⏳ Gerando...";

  html2canvas(tabelaGrade, {
    backgroundColor: document.body.classList.contains("dark-mode") ? "#111827" : "#ffffff",
    scale: 2,
    onclone: (docClone) => {
      docClone.querySelectorAll(".celula-bloco").forEach(bloco => {
        bloco.style.animation = "none";
        bloco.style.opacity = "1";
      });

      const thTurno = docClone.querySelector(".col-turno");
      if (thTurno) {
        thTurno.style.width = "68px";
        thTurno.innerText = "TURNO";
      }

      docClone.querySelectorAll(".turno-cell").forEach(td => {
        td.style.writingMode = "horizontal-tb";
        td.style.transform = "none";
        td.style.fontSize = "11px";
        td.style.letterSpacing = "0.02em";
      });
    }
  }).then(canvas => {
    const link = document.createElement("a");
    link.download = `grade-ufrpe-${cursoAtual}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
    if (btnBaixar) btnBaixar.innerText = "📸 Baixar PNG";
  });
}

function toggleDisciplina(d, elemento, silencioso = false) {
  if (elemento.classList.contains("concluida")) {
    if (!silencioso) mostrarAlerta("Esta disciplina já foi concluída!");
    return false;
  }

  const jaSelecionada = elemento.classList.contains("selecionada");
  const status = checarRequisitos(d);

  if (!jaSelecionada && !status.liberadaTotal) {
    if (!silencioso) {
      mostrarAlerta(status.msgErro);
      elemento.classList.add("conflito");
      setTimeout(() => elemento.classList.remove("conflito"), 350);
    }
    return false;
  }

  if (jaSelecionada) {
    d.h.forEach(b => delete usadas[b]);
  } else {
    for (const b of d.h) {
      if (usadas[b]) {
        if (!silencioso) {
          mostrarAlerta(`Conflito! "${usadas[b]}" já ocupa o horário ${b}.`);
          elemento.classList.add("conflito");
          setTimeout(() => elemento.classList.remove("conflito"), 350);
        }
        return false;
      }
    }
    d.h.forEach(b => usadas[b] = d.n);

    const limiteMax = cursosConfig[cursoAtual].limiteHorasSemanais;
    const novasHoras = Object.keys(usadas).length * 2;
    if (!silencioso && novasHoras > limiteMax) {
      mostrarAlerta(`⚠️ Aviso (Art. 233): Você atingiu ${novasHoras}h/sem (limite padrão de ${limiteMax}h/sem no ${cursosConfig[cursoAtual].sigla}).`);
    }
  }

  localStorage.setItem("minhaGrade", JSON.stringify(usadas));
  atualizarCelulas();
  atualizarContador();
  return true;
}

function toggleConcluida(d, elemento, event) {
  event.stopPropagation();
  const status = checarRequisitos(d);

  if (!concluidas.includes(d.n) && !status.liberadaReq) {
    mostrarAlerta(`🔒 Conclua primeiro os pré-requisitos: ${d.req.join(" e ")}`);
    return;
  }

  const index = concluidas.indexOf(d.n);
  const outroCursoSigla = cursoAtual === "lcc" ? "BCC" : "LCC";
  let equivalentesSincronizadas = [];

  if (index > -1) {
    concluidas.splice(index, 1);
    elemento.classList.remove("concluida");
    equivalentesSincronizadas = sincronizarEquivalencia(d, false);
  } else {
    if (elemento.classList.contains("selecionada")) {
      d.h.forEach(b => delete usadas[b]);
      elemento.classList.remove("selecionada");
      localStorage.setItem("minhaGrade", JSON.stringify(usadas));
    }
    concluidas.push(d.n);
    elemento.classList.add("concluida");
    elemento.classList.remove("bloqueada");
    equivalentesSincronizadas = sincronizarEquivalencia(d, true);
  }

  salvarConcluidasCurso();
  atualizarCelulas();
  atualizarContador();
  atualizarProgresso();
  atualizarInsignias();

  if (equivalentesSincronizadas.length > 0) {
    const acaoTxt = index > -1 ? "desmarcada" : "sincronizada";
    mostrarAlerta(`🔄 Equivalência ${acaoTxt} no ${outroCursoSigla}: ${equivalentesSincronizadas.join(", ")}`, "sucesso");
  }
}

function acaoPeriodo(p, acao) {
  let conflitos = 0;
  getDisciplinasAtuais().filter(d => d.p === p).forEach(d => {
    const el = domMap.get(d);
    if (!el || el.classList.contains("concluida")) return;
    const jaSelecionada = el.classList.contains("selecionada");

    if (acao === "selecionar" && !jaSelecionada) {
      if (!toggleDisciplina(d, el, true)) conflitos++;
    } else if (acao === "limpar" && jaSelecionada) {
      toggleDisciplina(d, el, true);
    }
  });

  if (acao === "selecionar" && conflitos > 0) {
    mostrarAlerta(`${conflitos} disciplina(s) ignorada(s) por conflito de horário ou pré-requisito.`);
  }
}

/* ===============================
   RENDERIZAÇÃO DOS PERÍODOS E PÍLULAS
=============================== */
function renderizarListaPeriodos() {
  const container = document.getElementById("periodos");
  const atalhosContainer = document.getElementById("atalhos-periodos");
  container.innerHTML = "";
  if (atalhosContainer) atalhosContainer.innerHTML = "";
  domMap.clear();

  const maxP = getMaxPeriodosAtuais();
  const listaAtual = getDisciplinasAtuais();

  for (let p = 1; p <= maxP; p++) {
    if (atalhosContainer) {
      const pill = document.createElement("button");
      pill.type = "button";
      pill.className = "pill-periodo";
      pill.innerText = `${p}º Período`;
      pill.onclick = () => {
        const colAlvo = document.getElementById(`col-periodo-${p}`);
        if (colAlvo) colAlvo.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" });
      };
      atalhosContainer.appendChild(pill);
    }

    const divPeriodo = document.createElement("div");
    divPeriodo.className = "periodo";
    divPeriodo.id = `col-periodo-${p}`;

    const topo = document.createElement("div");
    topo.className = "periodo-topo";

    const titulo = document.createElement("h3");
    titulo.innerHTML = `${p}º Período <span class="insignia" id="insignia-p${p}">${insignias[p]}</span>`;

    const divControles = document.createElement("div");
    divControles.className = "botoes-periodo";

    const btnSelecionar = document.createElement("button");
    btnSelecionar.type = "button";
    btnSelecionar.className = "btn-mini";
    btnSelecionar.innerText = "+ Todos";
    btnSelecionar.onclick = () => acaoPeriodo(p, "selecionar");

    const btnLimpar = document.createElement("button");
    btnLimpar.type = "button";
    btnLimpar.className = "btn-mini";
    btnLimpar.innerText = "- Limpar";
    btnLimpar.onclick = () => acaoPeriodo(p, "limpar");

    divControles.appendChild(btnSelecionar);
    divControles.appendChild(btnLimpar);
    topo.appendChild(titulo);
    topo.appendChild(divControles);
    divPeriodo.appendChild(topo);

    listaAtual.filter(d => d.p === p).forEach(d => {
      const div = document.createElement("div");
      div.className = `disciplina grupo-${d.g}`;

      const isEAD = d.h.some(b => b.startsWith("7") || b.startsWith("EAD"));
      const reqStatus = checarRequisitos(d);
      const jaConcluida = concluidas.includes(d.n);

      const infoDiv = document.createElement("div");
      infoDiv.className = "disc-info";

      const nomeDiv = document.createElement("div");
      nomeDiv.className = "disc-nome";
      nomeDiv.innerText = (!reqStatus.liberadaTotal && !jaConcluida) ? `🔒 ${d.n}` : d.n;

      const badgesDiv = document.createElement("div");
      badgesDiv.className = "disc-badges";

      d.h.forEach(codigoH => {
        const badge = document.createElement("span");
        badge.className = "badge-horario";
        badge.innerText = codigoH;
        badgesDiv.appendChild(badge);
      });

      if (isEAD) {
        const badgeEad = document.createElement("span");
        badgeEad.className = "badge-ead";
        badgeEad.innerText = "EAD";
        badgesDiv.appendChild(badgeEad);
      }

      infoDiv.appendChild(nomeDiv);
      infoDiv.appendChild(badgesDiv);

      const btnConcluir = document.createElement("span");
      btnConcluir.className = "btn-concluir";
      btnConcluir.innerHTML = "✔";
      btnConcluir.title = "Marcar como concluída";
      btnConcluir.onclick = (event) => toggleConcluida(d, div, event);

      div.appendChild(infoDiv);
      div.appendChild(btnConcluir);

      div.addEventListener("mouseenter", (e) => mostrarTooltip(d, e));
      div.addEventListener("mousemove", (e) => posicionarTooltip(e));
      div.addEventListener("mouseleave", esconderTooltip);

      domMap.set(d, div);

      if (jaConcluida) {
        div.classList.add("concluida");
      } else if (!reqStatus.liberadaTotal) {
        div.classList.add("bloqueada");
      }

      if (d.h.every(b => usadas[b] === d.n) && !jaConcluida) {
        div.classList.add("selecionada");
      }

      div.onclick = () => toggleDisciplina(d, div);
      divPeriodo.appendChild(div);
    });

    container.appendChild(divPeriodo);
  }

  atualizarInsignias();
}

// Inicialização
aplicarInterfaceCurso();
aplicarInterfaceVersao();
renderizarListaPeriodos();
atualizarCelulas();
atualizarContador();
atualizarProgresso();