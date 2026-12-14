# 🎓 Planejador Acadêmico Gamificado | UFRPE (LCC & BCC)

Uma aplicação web interativa desenvolvida para ajudar os estudantes de **Licenciatura em Computação (Noite)** e **Bacharelado em Ciência da Computação (Tarde)** da UFRPE a organizarem seus horários, acompanharem o progresso curricular e simularem a previsão de formatura de forma inteligente e visual.

O projeto funciona como um Web App completo diretamente no navegador do usuário, sem necessidade de banco de dados ou login.

---

## 🚀 Demonstração

Acesse o projeto online: (https://lucasmadureiro.github.io/grade-academica-lc-ufrpe/)

---

## ✨ Novidades da Versão 3.2 (Previsão de Formatura & Caminho Crítico)

* **🎓 Simulador de Previsão de Formatura (DAG):** Analisa o grafo de dependências do curso, considera as disciplinas já concluídas e as que estão em curso na grade atual e projeta o semestre exato de conclusão (`ex.: 2028.2`).
* **🔥 Identificação de Caminho Crítico e Gargalos:** Calcula automaticamente a maior cadeia sequencial de pré-requisitos pendentes (ex.: `Metodologia do Ensino → ESO I → ESO II → ESO III → ESO IV`), destacando as disciplinas sem folga que atrasam o curso em caso de reprovação.
* **⚠️ Teste de Estresse ("E se eu reprovar..."):** Permite simular a reprovação de qualquer disciplina em curso ou disponível e calcula em tempo real se a data final de formatura será empurrada ou se o atraso é absorvido por outras trilhas.
* **📅 Cronograma Sugerido Semestre a Semestre:** Gera uma linha do tempo futura distribuindo as matérias pendentes sem choques de horário, respeitando correquisitos e o limite máximo de disciplinas por semestre escolhido pelo aluno.
  **Calendário Acadêmico 2027 & Guia CEPE 744/2024 Integrados:** Consulta offline às datas oficiais de 2027.1 e 2027.2 (Sede/Dois Irmãos), feriados com impacto letivo, contagem regressiva para o próximo marco e resumo das principais regras do Regulamento Geral da Graduação (prioridade no SIGAA, quebra de pré-requisito, correquisitos e teto de carga horária).
  **Calculadora Oficial de Média (1ª VA, 2ª VA, 3ª VA e Final):** Simulador embutido seguindo a regra das duas maiores notas da UFRPE e cálculo da nota mínima necessária na Prova Final.

---

## ✨ Funcionalidades Principais

### 🔄 Multi-Curso & Interface Moderna (V3.1)

* **Suporte Unificado LCC + BCC:** Alterne instantaneamente entre a grade noturna de Licenciatura em Computação (1º ao 9º período) e a grade vespertina de Ciência da Computação (1º ao 5º período), com sincronização automática de **19 pares de disciplinas equivalentes**.
* **Navbar Fixa com Glassmorphism:** Barra superior translúcida com seletores em pílula (`LCC | BCC` e `Guiado | Livre`), acesso rápido ao simulador de formatura, alternador de tema (`Claro | Escuro`) e barra de progresso global sempre visíveis.
* **Cards em 2 Linhas com Badges e Tooltips:** Visual limpo separando o nome da disciplina das etiquetas de horário (`3T23`, `6T45`), além de *popovers* flutuantes ao passar o mouse exibindo pré-requisitos, correquisitos e equivalências.
* **Grade Horária com Faixas de Turno:** Coluna lateral destacando **Manhã**, **Tarde** e **Noite**, acompanhada de botão `×` no *hover* para remover disciplinas direto da tabela.

### 🎮 Gamificação e Motor de Lógica

* **Insígnias por Período & Barra de Progresso:** Cada período desbloqueia uma insígnia ao atingir 100% de conclusão, enquanto a barra global acompanha a evolução de **Calouro** a **Formado 🏆**.
* **🤖 Algoritmo Auto-Completar (Solver):** Preenche os horários livres da grade com um clique, priorizando cronologicamente os primeiros períodos disponíveis.
* **🔒 Motor de Requisitos & Anti-Colisão:** Valida pré-requisitos, correquisitos simultâneos e choques de horário no **🎯 Modo Guiado**, ou libera rascunhos livres no **🎈 Modo Livre**.
* **Persistência & Exportação:** Salva todo o estado localmente no navegador (`localStorage`) e exporta a grade horária em `.png` de alta resolução via `html2canvas`.

---

## 🛠️ Tecnologias Utilizadas

* **HTML5:** Estruturação semântica.
* **CSS3:** Variáveis nativas, Flexbox, Grid, Glassmorphism (`backdrop-filter`) e animações `@keyframes`.
* **JavaScript (ES6+):** Algoritmos de grafos (DFS para caminho crítico), escalonamento de semestres, sincronização de equivalências e manipulação dinâmica do DOM.
* **html2canvas:** Captura e exportação da grade horária em imagem.

---

## 📖 Como Usar

1. **Escolha seu curso:** Selecione **LCC (Noite)** ou **BCC (Tarde)** na barra superior.
2. **Marque o que já pagou:** Clique em **✔** ao lado das disciplinas concluídas para atualizar seu progresso e sincronizar equivalências automaticamente.
3. **Monte seu semestre:** Clique nas disciplinas para encaixá-las na grade ou use **✨ Auto-Completar**.
4. **Simule sua formatura:** Clique em **🎓 Previsão de Formatura** na barra superior para visualizar seus gargalos, o cronograma futuro e testar cenários de reprovação.
5. **Exporte sua grade:** Clique em **📸 Baixar PNG** para salvar a tabela em alta resolução.

---

## 👨‍💻 Autor

Desenvolvido por **Lucas Madureiro Matias**  
Licenciatura em Computação — UFRPE
