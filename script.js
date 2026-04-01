const animals = {
  paloma: {
    name: "Paloma migajera",
    image: "./imgs/therian_paloma.jpeg",
    tagline: "Tu arte marcial es aparecer cuando nadie te llamo.",
    description:
      "Sos 100% paloma del microcentro emocional. Te haces la digna, pero si te tiran una miga de atencion caes en picada. Vivis chequeando historias, te ofendes por deporte y siempre terminas orbitando donde sabes que no te conviene.",
  },
  ciervo: {
    name: "Ciervo cornudo",
    image: "./imgs/therian_ciervo.webp",
    tagline: "Elegancia de bosque, decisiones afectivas de terror.",
    description:
      "Tenes aura fina, pestañas largas y cero filtro para idealizar. Ves una red flag y pensas 'capaz esta pasando un mal momento'. Sos ese ser etereo que corre libre por el monte, directo hacia el peor vinculo disponible.",
  },
  gato: {
    name: "Gato estrella de terraza",
    image: "./imgs/therian_gato.jpg",
    tagline: "Frio por afuera, novelon mexicano por adentro.",
    description:
      "Te gusta hacerte el misterioso, pero necesitas que te miren aunque sea de reojo. Ignoras mensajes 7 horas para responder 'jajaja mal'. Si te gusta alguien te acercas con dignidad felina, pero por dentro estas haciendo zoom mental a cada interaccion.",
  },
  serpiente: {
    name: "Serpiente picante",
    image: "./imgs/therian_serpiente.webp",
    tagline: "No arrancas bardo, pero si arranca te anotas primero.",
    description:
      "Tenes radar para el chisme y una elasticidad moral impresionante cuando conviene. Decis 'yo cero drama' mientras redactas el audio mas filoso de la historia argentina. Sos magnetica, caotica y ligeramente peligrosa en grupos de WhatsApp.",
  },
  zorro: {
    name: "Zorro con flequillo azul",
    image: "./imgs/therian_zorro_peloazul.jpeg",
    tagline: "Main character total, aunque estes comprando un alfajor.",
    description:
      "Sos creatividad, delirio y look de persona que en cualquier momento dice 'me teñi porque cerro una etapa'. Tenes mil planes, doce versiones tuyas y una conviccion absoluta de que la vida merece ser vivida como si fuera un videoclip con presupuesto dudoso.",
  },
  foca: {
    name: "Foca de balneario en crisis",
    image: "./imgs/therian_foca.jpeg",
    tagline: "Tierna, aparatosa y un poco dada vuelta por la vida.",
    description:
      "Tenes energia de criatura adorable que parece relajada, pero internamente esta haciendo escandalo. Sos simpatica sin querer, te pegas a la gente que te cae bien y cuando algo te supera elegis el metodo ancestral: tirarte dramaticamente y esperar que alguien te alcance un snack.",
  },
  buho: {
    name: "Buho panelista de las 3 am",
    image: "./imgs/therian_buho.jpeg",
    tagline: "No dormis, observas.",
    description:
      "Sos silencio, mirada fija y una cantidad preocupante de pensamientos a horarios ilegales. Hablas poco, pero cuando hablas parece que estas cerrando una temporada entera. Tenes vibra de sabia del bosque con Wi-Fi y un archivo mental de humillaciones ajenas impecable.",
  },
  caballito: {
    name: "Caballito de mar melodramatico",
    image: "./imgs/therian_caballitodemar.jpeg",
    tagline: "Romantizacion full, estabilidad no tanto.",
    description:
      "Vivis las emociones como si tu corazon tuviera banda sonora propia. Te enamora el concepto, la tension, el detalle minimo, el 'ay no se que significa esto' y despues obvio sufris como corresponde. Sos delicadeza marina con vocacion de novela turca.",
  },
  cocodrilo: {
    name: "Cocodrilo de pantano rencoroso",
    image: "./imgs/therian_cocodrilo.jpeg",
    tagline: "Pareces quieto, pero estas calculando.",
    description:
      "No haces aspaviento al pedo. Esperas, miras, registras y cuando abris la boca ya tenes el argumento listo hace tres dias. Sos paz visual y amenaza administrativa. Si te hacen algo capaz no reaccionas en el momento, pero el Excel del resentimiento queda actualizado.",
  },
  aguila: {
    name: "Aguila en vigilancia premium",
    image: "./imgs/therian_aguila.jpeg",
    tagline: "Ves todo desde arriba y opinas con fundamento inventado.",
    description:
      "Tenes presencia de persona que entra a un lugar y ya parece tener informacion clasificada. Te encanta mirar el panorama completo, sacar conclusiones rapidisimas y actuar como si el destino fuera un proyecto personal tuyo. Un poco lider, un poco delulu, cero discreta.",
  },
  muchos: {
    name: "Therians muchos",
    image: "./imgs/therians_muchos.webp",
    tagline: "Tus voces de la cabeza no pueden elegir una sola personalidad.",
    description:
      "Sos muchos a la vez porque tus voces de la cabeza no pueden elegir una sola personalidad. Tu personalidad armo asamblea, nadie cedio y ahora convivis con siete criaturas discutiendo el volante. Un dia sos sabia del bosque, al otro un reptil vengativo, y media hora despues una foca sentimental. No tenes una esencia: tenes elenco.",
  },
};

const questions = [
  {
    text: "De un dia para el otro deja de responderte. Vos:",
    answers: [
      {
        text: "Releo todo a ver en que momento se desvio y de paso me humillo sola.",
        scores: { paloma: 2, foca: 1 },
      },
      {
        text: "Asumo que hice algo mal aunque objetivamente no haya evidencia.",
        scores: { ciervo: 2, caballito: 1 },
      },
      {
        text: "Bueno, listo. Igual me quedo pensando tres dias.",
        scores: { gato: 2, buho: 1 },
      },
      {
        text: "Le escribo algo ambiguo, como para ver si muerde.",
        scores: { serpiente: 2, cocodrilo: 1 },
      },
      {
        text: "En dos horas ya converti esto en desarrollo de personaje.",
        scores: { zorro: 2, aguila: 1 },
      },
    ],
  },
  {
    text: "En una previa sos la que:",
    answers: [
      {
        text: "Se acomoda cerca del morfi y se vuelve mascota colectiva.",
        scores: { foca: 2, paloma: 1 },
      },
      {
        text: "Termina contando su trauma favorito a alguien que conocio recien.",
        scores: { caballito: 2, ciervo: 1 },
      },
      {
        text: "Se queda callada mirando todo como si estuviera auditando el evento.",
        scores: { buho: 2, gato: 1 },
      },
      {
        text: "Detecta una tension, se acerca, y curiosamente no se va mas.",
        scores: { cocodrilo: 2, serpiente: 1 },
      },
      {
        text: "Le preocupa que el alcohol no alcance!",
        scores: { aguila: 2, zorro: 1 },
      },
    ],
  },
  {
    text: "Grupo de WhatsApp:",
    answers: [
      {
        text: "Estoy bastante presente aunque no siempre diga algo util.",
        scores: { paloma: 2, aguila: 1 },
      },
      {
        text: "Mando algo vulnerable y despues quiero desinstalar la app.",
        scores: { caballito: 2, ciervo: 1 },
      },
      {
        text: "No participo, pero leo absolutamente todo.",
        scores: { buho: 2, gato: 1 },
      },
      {
        text: "Aparezco, tiro un comentario filoso, y desaparezco en el barro.",
        scores: { serpiente: 2, cocodrilo: 1 },
      },
      {
        text: "Mando un sticker tan especifico que cambia la energia del chat.",
        scores: { zorro: 2, foca: 1 },
      },
    ],
  },
  {
    text: "Elegi plan de sabado:",
    answers: [
      {
        text: "Algo tranquilo que termina siendo cualquier cosa.",
        scores: { foca: 2, paloma: 1 },
      },
      {
        text: "Una cita que se que es pesima idea, pero bueno la trama.",
        scores: { ciervo: 2, caballito: 1 },
      },
      {
        text: "Quedarme en casa sin ver a nadie ni explicar nada.",
        scores: { gato: 2, buho: 1 },
      },
      {
        text: "Salir mas por lo que puede pasar que por el plan en si.",
        scores: { cocodrilo: 2, serpiente: 1 },
      },
      {
        text: "Algo improvisado que despues se vuelva anecdota nacional.",
        scores: { zorro: 2, aguila: 1 },
      },
    ],
  },
  {
    text: "Frase que te define bastante mas de lo que quisieras:",
    answers: [
      {
        text: "Capaz no era tan asi, pero igual me afecta.",
        scores: { paloma: 2, foca: 1 },
      },
      {
        text: "Yo igual entiendo por que hizo eso.",
        scores: { ciervo: 2, caballito: 1 },
      },
      {
        text: "No me suma.",
        scores: { gato: 2, buho: 1 },
      },
      {
        text: "No es tan simple y yo tengo pruebas.",
        scores: { serpiente: 2, cocodrilo: 1 },
      },
      {
        text: "No se bien que es, pero me interesa muchisimo.",
        scores: { aguila: 2, zorro: 1 },
      },
    ],
  },
  {
    text: "Cuando te gusta alguien:",
    answers: [
      {
        text: "Me pego un toque y empiezo a aparecer demasiado casualmente.",
        scores: { foca: 2, paloma: 1 },
      },
      {
        text: "Me involucro mas de lo que deberia y despues escribo poesia mental.",
        scores: { caballito: 2, ciervo: 1 },
      },
      {
        text: "Observo bastante antes de mover un solo bigote.",
        scores: { gato: 2, buho: 1 },
      },
      {
        text: "Juego un poco con la situacion porque la tension me alimenta.",
        scores: { serpiente: 2, cocodrilo: 1 },
      },
      {
        text: "Siento que hay algo especial rapidisimo y ya arme el trailer.",
        scores: { zorro: 2, aguila: 1 },
      },
    ],
  },
  {
    text: "Emilia, Maria o Tini:",
    answers: [
      {
        text: "Emilia.",
        scores: { zorro: 2, aguila: 1 },
      },
      {
        text: "Maria.",
        scores: { ciervo: 2, caballito: 1 },
      },
      {
        text: "Tini.",
        scores: { gato: 2, buho: 1 },
      },
      {
        text: "Ninguna, yo no vine a opinar de la dinamica social.",
        scores: { serpiente: 2, cocodrilo: 1 },
      },
      {
        text: "Catriel y Paco.",
        scores: { paloma: 2, foca: 1 },
      },
    ],
  },
  {
    text: "Trago fav:",
    answers: [
      {
        text: "Aperol.",
        scores: { paloma: 2, zorro: 1 },
      },
      {
        text: "Fernet soy capo.",
        scores: { cocodrilo: 2, serpiente: 1 },
      },
      {
        text: "Gin tonic, porque necesito sentirme sofisticada en una terraza.",
        scores: { gato: 2, buho: 1 },
      },
      {
        text: "Algo rarisimo que nadie pidio pero yo si porque ahi va la distintaaaaaa.",
        scores: { aguila: 2, zorro: 1 },
      },
      {
        text: "Lo que venga.",
        scores: { caballito: 2, foca: 1 },
      },
    ],
  },
  {
    text: "Tu red flag mas honesta:",
    answers: [
      {
        text: "Confundo señales minimas con destino.",
        scores: { paloma: 2, ciervo: 1 },
      },
      {
        text: "Idealizo gente con datos insuficientes.",
        scores: { caballito: 2, ciervo: 1 },
      },
      {
        text: "Desaparezco porque me dio paja existir socialmente.",
        scores: { buho: 2, gato: 1 },
      },
      {
        text: "No me olvido de nada, literalmente de nada.",
        scores: { cocodrilo: 2, serpiente: 1 },
      },
      {
        text: "Cambio de personalidad segun el soundtrack del dia.",
        scores: { zorro: 2, aguila: 1 },
      },
    ],
  },
  {
    text: "Por que estas haciendo este test?",
    answers: [
      {
        text: "Porque me encanta la idea de que un test defina mi espiritu animal.",
        scores: { zorro: 2, aguila: 1 },
      },
      {
        text: "Porque me gusta descubrir cosas nuevas sobre mi misma.",
        scores: { ciervo: 2, caballito: 1 },
      },
      {
        text: "Porque me gusta hacer tests y no tengo nada mejor que hacer.",
        scores: { gato: 2, buho: 1 },
      },
      {
        text: "Porque me interesa ver que resultado sale aunque no sepa bien para que sirve.",
        scores: { serpiente: 2, cocodrilo: 1 },
      },
      {
        text: "Porque me lo mando athina y no quiero quedar mal.",
        scores: { paloma: 2, foca: 1 },
      },
    ],
  }
];

const resultOrder = [
  "paloma",
  "ciervo",
  "gato",
  "serpiente",
  "zorro",
  "foca",
  "buho",
  "caballito",
  "cocodrilo",
  "aguila",
  "muchos",
];

const state = {
  currentQuestion: 0,
  completed: false,
  answerPattern: [],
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
    button.addEventListener("click", () => selectAnswer(question.answers.indexOf(answer)));
    answersContainer.appendChild(button);
  });
}

function selectAnswer(answerIndex) {
  state.answerPattern.push(answerIndex);
  state.currentQuestion += 1;

  if (state.currentQuestion >= questions.length) {
    showResult();
    return;
  }

  renderQuestion();
}

function getWinner() {
  const signature = state.answerPattern.reduce(
    (value, answerIndex) => (value * 5 + answerIndex) % resultOrder.length,
    0
  );
  return resultOrder[signature];
}

function showResult() {
  const winner = getWinner();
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
  state.answerPattern = [];
}
