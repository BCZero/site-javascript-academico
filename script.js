// Seletores reutilizados ao longo do projeto
const body = document.body;
const menuToggle = document.querySelector("#menuToggle");
const navLinks = document.querySelector("#navLinks");
const readingProgress = document.querySelector("#readingProgress");
const backToTop = document.querySelector("#backToTop");

// Menu mobile: abre, fecha e atualiza os atributos de acessibilidade
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.classList.toggle("open", isOpen);
  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Barra de leitura, botão de topo e destaque do item atual do menu
const sections = [...document.querySelectorAll("main section[id]")];
const navItems = [...document.querySelectorAll(".nav-links a")];

function updateScrollElements() {
  const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollableHeight > 0 ? (window.scrollY / scrollableHeight) * 100 : 0;
  readingProgress.style.width = `${progress}%`;
  backToTop.classList.toggle("visible", window.scrollY > 700);

  let currentSection = "";
  sections.forEach((section) => {
    if (window.scrollY >= section.offsetTop - 150) {
      currentSection = section.id;
    }
  });

  navItems.forEach((item) => {
    item.classList.toggle("active", item.getAttribute("href") === `#${currentSection}`);
  });
}

window.addEventListener("scroll", updateScrollElements, { passive: true });
backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
updateScrollElements();

// Animação suave quando os elementos entram na área visível
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

// Alternância entre os temas claro e escuro
const themeToggle = document.querySelector("#themeToggle");
const themeIcon = themeToggle.querySelector(".theme-icon");
const themeLabel = themeToggle.querySelector(".theme-label");

function setTheme(isDark) {
  body.classList.toggle("dark-theme", isDark);
  themeIcon.textContent = isDark ? "☼" : "☾";
  themeLabel.textContent = isDark ? "Tema claro" : "Tema escuro";
  localStorage.setItem("jslab-theme", isDark ? "dark" : "light");
}

setTheme(localStorage.getItem("jslab-theme") === "dark");
themeToggle.addEventListener("click", () => setTheme(!body.classList.contains("dark-theme")));

// Contador do laboratório
let counter = 0;
const counterValue = document.querySelector("#counterValue");

function updateCounter(value) {
  counter = value;
  counterValue.textContent = counter;
  counterValue.style.color = counter < 0 ? "var(--danger)" : "var(--yellow)";
}

document.querySelector("#increaseButton").addEventListener("click", () => updateCounter(counter + 1));
document.querySelector("#decreaseButton").addEventListener("click", () => updateCounter(counter - 1));
document.querySelector("#resetButton").addEventListener("click", () => updateCounter(0));

// Quiz: perguntas e respostas ficam reunidas em um único array
const quizQuestions = [
  {
    question: "Qual é a principal função do JavaScript em uma página?",
    options: ["Organizar textos", "Criar interatividade", "Definir as cores", "Hospedar o site"],
    correct: 1
  },
  {
    question: "Em que ano o JavaScript foi criado?",
    options: ["1989", "1995", "2005", "2015"],
    correct: 1
  },
  {
    question: "Qual tecnologia permite usar JavaScript no servidor?",
    options: ["Photoshop", "MySQL", "Node.js", "Figma"],
    correct: 2
  }
];

let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;

const quizContent = document.querySelector("#quizContent");
const quizResult = document.querySelector("#quizResult");
const quizStep = document.querySelector("#quizStep");
const quizProgressBar = document.querySelector("#quizProgressBar");
const quizQuestion = document.querySelector("#quizQuestion");
const quizOptions = document.querySelector("#quizOptions");
const quizNext = document.querySelector("#quizNext");

function renderQuestion() {
  const item = quizQuestions[currentQuestion];
  selectedAnswer = null;
  quizStep.textContent = `PERGUNTA ${currentQuestion + 1} DE ${quizQuestions.length}`;
  quizProgressBar.style.width = `${((currentQuestion + 1) / quizQuestions.length) * 100}%`;
  quizQuestion.textContent = item.question;
  quizNext.disabled = true;
  quizNext.textContent = currentQuestion === quizQuestions.length - 1 ? "Ver resultado" : "Próxima pergunta";
  quizOptions.innerHTML = "";

  item.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "quiz-option";
    button.textContent = option;
    button.addEventListener("click", () => selectAnswer(index, button));
    quizOptions.appendChild(button);
  });
}

function selectAnswer(index, selectedButton) {
  if (selectedAnswer !== null) return;

  selectedAnswer = index;
  const correctIndex = quizQuestions[currentQuestion].correct;
  const optionButtons = [...quizOptions.children];

  selectedButton.classList.add(index === correctIndex ? "correct" : "incorrect");
  optionButtons[correctIndex].classList.add("correct");
  optionButtons.forEach((button) => { button.disabled = true; });

  if (index === correctIndex) score += 1;
  quizNext.disabled = false;
}

function showQuizResult() {
  quizContent.hidden = true;
  quizResult.hidden = false;
  document.querySelector("#resultScore").textContent = `${score}/${quizQuestions.length}`;
  document.querySelector("#resultTitle").textContent = score === 3 ? "Excelente!" : score >= 2 ? "Muito bem!" : "Continue estudando!";
  document.querySelector("#resultMessage").textContent =
    score === 3 ? "Você dominou os conceitos principais." :
    score >= 2 ? "Você está no caminho certo." :
    "Revise o conteúdo e tente mais uma vez.";
}

quizNext.addEventListener("click", () => {
  currentQuestion += 1;
  if (currentQuestion < quizQuestions.length) renderQuestion();
  else showQuizResult();
});

document.querySelector("#restartQuiz").addEventListener("click", () => {
  currentQuestion = 0;
  score = 0;
  quizResult.hidden = true;
  quizContent.hidden = false;
  renderQuestion();
});

renderQuestion();

// Exemplos de código apresentados nas três abas
const codeExamples = {
  html: {
    file: "index.html",
    code: `<div class="cartao">
  <h2>Olá, mundo!</h2>
  <p id="mensagem">
    JavaScript torna a Web interativa.
  </p>
  <button id="botao">Clique aqui</button>
</div>`
  },
  css: {
    file: "style.css",
    code: `.cartao {
  padding: 2rem;
  border-radius: 12px;
  background: white;
  text-align: center;
}

button {
  background: #f7df1e;
  cursor: pointer;
}`
  },
  javascript: {
    file: "script.js",
    code: `const botao = document.querySelector("#botao");
const mensagem = document.querySelector("#mensagem");

botao.addEventListener("click", () => {
  mensagem.textContent = "A Web ganhou vida!";
});`
  }
};

const codeExample = document.querySelector("#codeExample");
const codeFileName = document.querySelector("#codeFileName");
const codeTabs = document.querySelectorAll(".code-tab");

function showCode(language) {
  codeFileName.textContent = codeExamples[language].file;
  codeExample.textContent = codeExamples[language].code;
  codeTabs.forEach((tab) => {
    const isActive = tab.dataset.code === language;
    tab.classList.toggle("active", isActive);
    tab.setAttribute("aria-selected", isActive);
  });
}

codeTabs.forEach((tab) => tab.addEventListener("click", () => showCode(tab.dataset.code)));
showCode("html");

// Pequena demonstração e cópia do código exibido
const demoButton = document.querySelector("#demoButton");
const demoText = document.querySelector("#demoText");
demoButton.addEventListener("click", () => {
  demoText.textContent = demoText.textContent.includes("ganhou")
    ? "JavaScript torna a Web interativa."
    : "A Web ganhou vida!";
});

document.querySelector("#copyCode").addEventListener("click", async (event) => {
  try {
    await navigator.clipboard.writeText(codeExample.textContent);
    event.currentTarget.textContent = "Código copiado!";
  } catch {
    event.currentTarget.textContent = "Selecione e copie";
  }
  setTimeout(() => { event.currentTarget.textContent = "Copiar código"; }, 1800);
});
