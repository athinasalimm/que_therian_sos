const animals = {
  paloma: {
    name: "Paloma migajera",
    image: "./imgs/therian_paloma.jpeg",
    tagline: "Tu arte marcial es aparecer cuando nadie te llamó.",
    description:
      "Sos 100% paloma del microcentro emocional. Te hacés la digna, pero si te tiran una miga de atención caés en picada. Vivís chequeando historias, te ofendés por deporte y siempre terminás orbitando donde sabés que no te conviene.",
  },
  ciervo: {
    name: "Ciervo cornudo",
    image: "./imgs/therian_ciervo.webp",
    tagline: "Elegancia de bosque, decisiones afectivas de terror.",
    description:
      "Tenés aura fina, pestañas largas y cero filtro para idealizar. Ves una red flag y pensás 'capaz está pasando un mal momento'. Sos ese ser etéreo que corre libre por el monte... directo hacia el peor vínculo disponible.",
  },
  gato: {
    name: "Gato estrella de terraza",
    image: "./imgs/therian_gato.jpg",
    tagline: "Frío por afuera, novelón mexicano por adentro.",
    description:
      "Te gusta hacerte el misterioso, pero necesitás que te miren aunque sea de reojo. Ignorás mensajes 7 horas para responder 'jajaja mal'. Si te gusta alguien te acercás con dignidad felina, pero por dentro estás haciendo zoom mental a cada interacción.",
  },
  serpiente: {
    name: "Serpiente picante",
    image: "./imgs/therian_serpiente.webp",
    tagline: "No arrancás bardo, pero si arranca te anotás primero.",
    description:
      "Tenés radar para el chisme y una elasticidad moral impresionante cuando conviene. Decís 'yo cero drama' mientras redactás el audio más filoso de la historia argentina. Sos magnética, caótica y ligeramente peligrosa en grupos de WhatsApp.",
  },
  zorro: {
    name: "Zorro con flequillo azul",
    image: "./imgs/therian_zorro_peloazul.jpeg",
    tagline: "Main character total, aunque estés comprando un alfajor.",
    description:
      "Sos creatividad, delirio y look de persona que en cualquier momento dice 'me teñí porque cerró una etapa'. Tenés mil planes, doce versiones tuyas y una convicción absoluta de que la vida merece ser vivida como si fuera un videoclip con presupuesto dudoso.",
  },
};

const questions = [
  {
    text: "De un día para el otro deja de responderte. Vos:",
    answers: [
      { text: "Releo todo a ver en qué momento se desvió.", animal: "paloma" },
      { text: "Asumo que hice algo mal, aunque no sepa qué.", animal: "ciervo" },
      { text: "Bueno, listo.", animal: "gato" },
      { text: "Le escribo algo medio ambiguo, más por curiosidad que por otra cosa.", animal: "serpiente" },
      { text: "En unas horas ya estoy en otra historia completamente distinta.", animal: "zorro" },
    ],
  },
  {
    text: "En una previa sos la que:",
    answers: [
      { text: "Va circulando, viendo dónde está lo interesante.", animal: "paloma" },
      { text: "Termina teniendo una charla intensa con alguien random.", animal: "ciervo" },
      { text: "Llega cuando ya está todo armado.", animal: "gato" },
      { text: "Ya sabe cosas que no debería saber.", animal: "serpiente" },
      { text: "Me preocupa si va a alcanzar el ron o no!", animal: "zorro" },
    ],
  },
  {
    text: "Grupo de WhatsApp:",
    answers: [
      { text: "Estoy bastante presente, aunque no siempre diga algo relevante.", animal: "paloma" },
      { text: "A veces mando cosas largas y después me arrepiento.", animal: "ciervo" },
      { text: "No participo, pero leo todo.", animal: "gato" },
      { text: "Aparezco, digo algo, y desaparezco.", animal: "serpiente" },
      { text: "Mando cosas medio raras que a algunos les encantan.", animal: "zorro" },
    ],
  },
  {
    text: "Elegí plan de sábado:",
    answers: [
      { text: "Algo tranquilo que termina siendo cualquier cosa.", animal: "paloma" },
      { text: "Una cita que sé que no es buena idea.", animal: "ciervo" },
      { text: "Quedarme en casa sin ver a nadie.", animal: "gato" },
      { text: "Salir más por lo que puede pasar que por el plan en sí.", animal: "serpiente" },
      { text: "Algo medio improvisado que después se vuelva anécdota.", animal: "zorro" },
    ],
  },
  {
    text: "Frase que te define:",
    answers: [
      { text: "Capaz no era tan así.", animal: "paloma" },
      { text: "Yo igual entiendo por qué hizo eso.", animal: "ciervo" },
      { text: "No me suma.", animal: "gato" },
      { text: "No es tan simple.", animal: "serpiente" },
      { text: "No sé bien qué es, pero me interesa.", animal: "zorro" },
    ],
  },
  {
    text: "Cuando te gusta alguien:",
    answers: [
      { text: "Aparezco de a poco, pero constante.", animal: "paloma" },
      { text: "Me involucro más de lo que debería.", animal: "ciervo" },
      { text: "Observo bastante antes de hacer algo.", animal: "gato" },
      { text: "Juego un poco con la situación.", animal: "serpiente" },
      { text: "Siento que hay algo especial bastante rápido.", animal: "zorro" },
    ],
  },
  {
  text: "Emilia, María o Tini:",
  answers: [
    { text: "Emilia", animal: "paloma" },
    { text: "María", animal: "ciervo" },
    { text: "Tini", animal: "gato" },
    { text: "Tini, pero no María", animal: "serpiente" },
    { text: "No me importa", animal: "zorro" },
    { text: "Catriel y Paco", animal: "zorro" },
  ],
}
];

const state = {
  currentQuestion: 0,
  completed: false,
  scores: {
    paloma: 0,
    ciervo: 0,
    gato: 0,
    serpiente: 0,
    zorro: 0,
  },
};

const startBtn = document.querySelector("#start-btn");
const quizCard = document.querySelector("#quiz-card");
const heroCard = document.querySelector(".hero-card");
const questionCounter = document.querySelector("#question-counter");
const questionText = document.querySelector("#question-text");
const answersContainer = document.querySelector("#answers");
const progressBar = document.querySelector("#progress-bar");

startBtn?.addEventListener("click", startQuiz);

function startQuiz() {
  heroCard.classList.add("hidden");
  quizCard.classList.remove("hidden");
  quizCard.classList.remove("quiz-card-result");
  resetQuizState();
  renderQuestion();
}

function renderQuestion() {
  const question = questions[state.currentQuestion];
  const progress = ((state.currentQuestion + 1) / questions.length) * 100;

  quizCard.classList.remove("quiz-card-result");
  questionCounter.textContent = `Pregunta ${state.currentQuestion + 1} de ${questions.length}`;
  questionText.textContent = question.text;
  progressBar.style.width = `${progress}%`;
  answersContainer.innerHTML = "";

  question.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer-btn";
    button.textContent = answer.text;
    button.addEventListener("click", () => selectAnswer(answer.animal));
    answersContainer.appendChild(button);
  });
}

function selectAnswer(animal) {
  state.scores[animal] += 1;
  state.currentQuestion += 1;

  if (state.currentQuestion >= questions.length) {
    showResult();
    return;
  }

  renderQuestion();
}

function showResult() {
  const winner = Object.entries(state.scores).sort((a, b) => b[1] - a[1])[0][0];
  const result = animals[winner];

  state.completed = true;
  quizCard.classList.add("quiz-card-result");
  questionCounter.textContent = "Resultado";
  questionText.textContent = `Sos: ${result.name}`;
  progressBar.style.width = "100%";
  answersContainer.innerHTML = `
    <article class="result-inline">
      <figure class="result-figure">
        <img class="result-inline-image" src="${result.image}" alt="${result.name}" />
      </figure>
      <div class="result-copy">
        <p class="result-tagline">${result.tagline}</p>
        <p class="result-description">${result.description}</p>
      </div>
    </article>
  `;
}

function resetQuizState() {
  state.currentQuestion = 0;
  state.completed = false;
  Object.keys(state.scores).forEach((animal) => {
    state.scores[animal] = 0;
  });
}
