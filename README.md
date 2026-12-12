# 🎓 Planejador Acadêmico Gamificado | UFRPE (LCC & BCC)

Uma aplicação web interativa desenvolvida para ajudar os estudantes de **Licenciatura em Computação (Noite)** e **Bacharelado em Ciência da Computação (Tarde)** da UFRPE a organizarem seus horários de forma inteligente, visual e motivadora.

O projeto vai muito além de uma simples tabela de horários: funciona como um Web App completo diretamente no navegador do usuário, sem necessidade de banco de dados ou login.

---

## 🚀 Demonstração

Acesse o projeto online: (https://lucasmadureiro.github.io/grade-academica-lc-ufrpe/)**

---

## ✨ Novidades da Versão 3.1 (Multi-Curso & Desktop Pro)

* **🔄 Suporte Unificado LCC + BCC:** Alterne instantaneamente entre a grade noturna de Licenciatura em Computação (1º ao 9º período) e a grade vespertina de Ciência da Computação (1º ao 5º período), com sincronização automática de **19 pares de disciplinas equivalentes**.
* **🪟 Navbar Fixa com Glassmorphism:** Barra superior translúcida com seletores em pílula (`LCC | BCC` e `Guiado | Livre`), alternador de tema e barra de progresso global sempre visíveis.
* **🃏 Cards em 2 Linhas com Badges e Tooltips:** Visual limpo separando o nome da disciplina das etiquetas de horário (`3T23`, `6T45`), além de *popovers* flutuantes ao passar o mouse exibindo pré-requisitos, correquisitos e equivalências.
* **📅 Grade Horária com Faixas de Turno:** Coluna lateral destacando **Manhã**, **Tarde** e **Noite**, acompanhada de botão `×` no *hover* para remover disciplinas direto da tabela.

---

## ✨ Funcionalidades Principais

### 🎮 Gamificação e Acompanhamento

* **Insígnias por Período:** Cada período possui uma insígnia oculta que é desbloqueada automaticamente ao concluir 100% de suas disciplinas.
* **Barra de Progresso Global:** Acompanhamento visual em tempo real, indo de **Calouro** a **Formado 🏆**, conforme o aluno avança no curso.
* **Dashboard de Carga Horária:** Cálculo automático do total de disciplinas e horas semanais selecionadas.

### ⚙️ Motor de Lógica e Segurança

* **🤖 Algoritmo Auto-Completar (Solver):** Um clique preenche os horários livres da grade priorizando cronologicamente os primeiros períodos disponíveis.
* **🔒 Motor de Requisitos Acadêmicos:** Bloqueia visual e funcionalmente disciplinas com pré-requisitos pendentes ou exige correquisitos simultâneos no **🎯 Modo Guiado**, permitindo rascunhos livres no **🎈 Modo Livre**.
* **Sistema Anti-Colisão & Persistência:** Impede choques de horário com feedback visual e salva todo o progresso localmente no navegador (`localStorage`).
* **📸 Exportação para Imagem:** Integração com `html2canvas` para baixar a grade montada em `.png`.

---

## 🛠️ Tecnologias Utilizadas

* **HTML5:** Estruturação semântica.
* **CSS3:** Variáveis nativas, Flexbox, Grid, Glassmorphism (`backdrop-filter`) e animações `@keyframes`.
* **JavaScript (ES6+):** Gerenciamento de estado, sincronização de equivalências, `localStorage` e manipulação dinâmica do DOM.
* **html2canvas:** Captura e exportação da grade horária em imagem.

---

## 📖 Como Usar

1. **Escolha seu curso:** Selecione **LCC (Noite)** ou **BCC (Tarde)** na barra superior.
2. **Monte seu semestre:** Clique nas disciplinas para encaixá-las na grade ou use `+ Todos` no topo de cada período.
3. **Adicione seus extras:** Clique em qualquer célula vazia da grade para registrar estágio, monitoria ou atividades pessoais.
4. **Marque o que já pagou:** Clique em **✔** ao lado da disciplina para concluí-la — ela sairá da grade, atualizará a barra de progresso e sincronizará equivalências com o outro curso.
5. **Salve sua grade:** Clique em **📸 Baixar PNG** para exportar a tabela em alta resolução.

---

## 👨‍💻 Autor

Desenvolvido por **Lucas Madureiro Matias**  
Licenciatura em Computação — UFRPE
