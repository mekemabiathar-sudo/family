const allQuestions = [
  // =========================
  // PARTIE 1 : ENFANTS
  // =========================
  {
    section: "Partie 1",
    sectionLabel: "Enfants de Monsieur Anatole Mekem et Madame Lontsie Emilienne",
    question: "Quel est l'effectif total de la fratrie issue de l'union du père et de la mère de cette famille ?",
    answers: ["3", "4", "5", "6"],
    correct: 2
  },
  {
    section: "Partie 1",
    sectionLabel: "Enfants de Monsieur Anatole Mekem et Madame Lontsie Emilienne",
    question: "Quel membre ouvre l'ordre chronologique des naissances au sein de cette fratrie ?",
    answers: ["Aurelien Fopa", "Nzangue Gildas", "Joel Dakomene", "Abiathar Kuete"],
    correct: 0
  },
  {
    section: "Partie 1",
    sectionLabel: "Enfants de Monsieur Anatole Mekem et Madame Lontsie Emilienne",
    question: "Quel membre occupe le deuxième rang dans l'ordre des naissances ?",
    answers: ["Gedeons Tindo", "Nzangue Gildas", "Joel Dakomene", "Abiathar Kuete"],
    correct: 1
  },
  {
    section: "Partie 1",
    sectionLabel: "Enfants de Monsieur Anatole Mekem et Madame Lontsie Emilienne",
    question: "Quel membre occupe la troisième position dans la fratrie ?",
    answers: ["Joel Dakomene", "Aurelien Fopa", "Gedeons Tindo", "Abiathar Kuete"],
    correct: 0
  },
  {
    section: "Partie 1",
    sectionLabel: "Enfants de Monsieur Anatole Mekem et Madame Lontsie Emilienne",
    question: "Quel membre apparaît en quatrième position dans l'ordre des naissances ?",
    answers: ["Abiathar Kuete", "Gedeons Tindo", "Nzangue Gildas", "Joel Dakomene"],
    correct: 1
  },
  {
    section: "Partie 1",
    sectionLabel: "Enfants de Monsieur Anatole Mekem et Madame Lontsie Emilienne",
    question: "Quel membre clôt l'ordre des naissances de cette fratrie ?",
    answers: ["Abiathar Kuete", "Aurelien Fopa", "Nzangue Gildas", "Gedeons Tindo"],
    correct: 0
  },
  {
    section: "Partie 1",
    sectionLabel: "Enfants de Monsieur Anatole Mekem et Madame Lontsie Emilienne",
    question: "En quelle année le père de la famille est-il né ?",
    answers: ["1960", "1963", "1965", "1970"],
    correct: 1
  },
  {
    section: "Partie 1",
    sectionLabel: "Enfants de Monsieur Anatole Mekem et Madame Lontsie Emilienne",
    question: "En quelle année la mère de la famille est-elle née ?",
    answers: ["1967", "1968", "1969", "1972"],
    correct: 2
  },
  {
    section: "Partie 1",
    sectionLabel: "Enfants de Monsieur Anatole Mekem et Madame Lontsie Emilienne",
    question: "Dans quelle localité le père de la famille est-il né ?",
    answers: ["Balessing", "Batcham", "Dschang", "Bafoussam"],
    correct: 1
  },
  {
    section: "Partie 1",
    sectionLabel: "Enfants de Monsieur Anatole Mekem et Madame Lontsie Emilienne",
    question: "Dans quelle localité la mère de la famille est-elle née ?",
    answers: ["Batcham", "Douala", "Balessing", "Yaoundé"],
    correct: 2
  },
  {
    section: "Partie 1",
    sectionLabel: "Enfants de Monsieur Anatole Mekem et Madame Lontsie Emilienne",
    question: "Quel diplôme secondaire a été obtenu par le père de la famille ?",
    answers: ["BAC D", "BAC C", "BEPC", "Probatoire"],
    correct: 1
  },
  {
    section: "Partie 1",
    sectionLabel: "Enfants de Monsieur Anatole Mekem et Madame Lontsie Emilienne",
    question: "Quel diplôme secondaire a été obtenu par la mère de la famille ?",
    answers: ["BAC", "BEPC", "CAP", "Licence"],
    correct: 1
  },
  {
    section: "Partie 1",
    sectionLabel: "Enfants de Monsieur Anatole Mekem et Madame Lontsie Emilienne",
    question: "Quel parcours post-secondaire a été entrepris par le père de la famille après l’obtention de son diplôme secondaire ?",
    answers: [
      "Le concours des eaux et forêts",
      "L'université de Yaoundé",
      "Le concours de police",
      "L'école militaire"
    ],
    correct: 0
  },
  {
    section: "Partie 1",
    sectionLabel: "Enfants de Monsieur Anatole Mekem et Madame Lontsie Emilienne",
    question: "Quel parcours a été suivi par la mère de la famille après l'obtention de son diplôme secondaire ?",
    answers: [
      "Le CENAJES de Dschang",
      "L'université de Douala",
      "L'école normale",
      "Un concours administratif"
    ],
    correct: 0
  },
  {
    section: "Partie 1",
    sectionLabel: "Enfants de Monsieur Anatole Mekem et Madame Lontsie Emilienne",
    question: "Quel est le véritable nom porté à l'origine par le père de la famille ?",
    answers: ["Seigning", "Mekem", "Tindo", "Nzangue"],
    correct: 0
  },
  {
    section: "Partie 1",
    sectionLabel: "Enfants de Monsieur Anatole Mekem et Madame Lontsie Emilienne",
    question: "Pour quelle raison le père de la famille a-t-il utilisé ce nom ?",
    answers: [
      "Parce qu'il préférait ce nom",
      "Parce qu'il a emprunté l'identité de son frère pour poursuivre ses études",
      "Parce qu'il a changé de nom après son mariage",
      "Parce qu'il s'agissait d'un surnom local"
    ],
    correct: 1
  },
  {
    section: "Partie 1",
    sectionLabel: "Enfants de Monsieur Anatole Mekem et Madame Lontsie Emilienne",
    question: "En quelle année est né l'aîné de la fratrie ?",
    answers: ["1988", "1989", "1990", "1991"],
    correct: 1
  },
  {
    section: "Partie 1",
    sectionLabel: "Enfants de Monsieur Anatole Mekem et Madame Lontsie Emilienne",
    question: "En quelle année est né le deuxième enfant de la fratrie ?",
    answers: ["1990", "1991", "1992", "1993"],
    correct: 1
  },
  {
    section: "Partie 1",
    sectionLabel: "Enfants de Monsieur Anatole Mekem et Madame Lontsie Emilienne",
    question: "En quelle année est né le troisième enfant de la fratrie ?",
    answers: ["1992", "1993", "1994", "1995"],
    correct: 2
  },
  {
    section: "Partie 1",
    sectionLabel: "Enfants de Monsieur Anatole Mekem et Madame Lontsie Emilienne",
    question: "En quelle année est né le quatrième enfant de la fratrie ?",
    answers: ["1994", "1995", "1996", "1997"],
    correct: 2
  },
  {
    section: "Partie 1",
    sectionLabel: "Enfants de Monsieur Anatole Mekem et Madame Lontsie Emilienne",
    question: "En quelle année est né le cinquième enfant de la fratrie ?",
    answers: ["1998", "1999", "2000", "2001"],
    correct: 2
  },

  // =========================
  // PARTIE 2 : PETITS-ENFANTS
  // =========================
  {
    section: "Partie 2",
    sectionLabel: "Petits-enfants",
    question: "Dans quel pays réside actuellement l'aîné de la fratrie ?",
    answers: ["France", "Cameroun", "Allemagne", "Belgique"],
    correct: 2
  },
  {
    section: "Partie 2",
    sectionLabel: "Petits-enfants",
    question: "En quelle année l'aîné de la fratrie s'est-il installé dans ce pays ?",
    answers: ["2006", "2007", "2008", "2009"],
    correct: 2
  },
  {
    section: "Partie 2",
    sectionLabel: "Petits-enfants",
    question: "Quel est le nom de la conjointe de l'aîné de la fratrie ?",
    answers: ["Dorothee Ronnisch", "Dorothee Schmidt", "Dorothea Ronnisch", "Dorote Ronisch"],
    correct: 0
  },
  {
    section: "Partie 2",
    sectionLabel: "Petits-enfants",
    question: "En quelle année leur union a-t-elle été célébrée ?",
    answers: ["2015", "2016", "2017", "2018"],
    correct: 2
  },
  {
    section: "Partie 2",
    sectionLabel: "Petits-enfants",
    question: "Quel est l'effectif des descendants directs du foyer de l'aîné de la fratrie ?",
    answers: ["1", "2", "3", "4"],
    correct: 2
  },
  {
    section: "Partie 2",
    sectionLabel: "Petits-enfants",
    question: "Quel est le prénom du premier enfant du foyer de l'aîné ?",
    answers: ["Joshua", "Louis", "Nessa", "Michel"],
    correct: 0
  },
  {
    section: "Partie 2",
    sectionLabel: "Petits-enfants",
    question: "Quel est le prénom du deuxième enfant du foyer de l'aîné ?",
    answers: ["Michel", "Louis", "Kylian", "Nessa"],
    correct: 1
  },
  {
    section: "Partie 2",
    sectionLabel: "Petits-enfants",
    question: "Quel est le prénom du troisième enfant du foyer de l'aîné ?",
    answers: ["Joshua", "Kayla", "Nessa", "Dorothee"],
    correct: 2
  },
  {
    section: "Partie 2",
    sectionLabel: "Petits-enfants",
    question: "En quelle année est né le premier enfant du foyer de l'aîné ?",
    answers: ["2018", "2019", "2020", "2021"],
    correct: 2
  },
  {
    section: "Partie 2",
    sectionLabel: "Petits-enfants",
    question: "En quelle année est né le deuxième enfant du foyer de l'aîné ?",
    answers: ["2020", "2021", "2022", "2023"],
    correct: 2
  },
  {
    section: "Partie 2",
    sectionLabel: "Petits-enfants",
    question: "En quelle année est né le troisième enfant du foyer de l'aîné ?",
    answers: ["2022", "2023", "2024", "2025"],
    correct: 2
  },
   {
    section: "Partie 2",
    sectionLabel: "Petits-enfants",
    question: "Dans quel pays réside actuellement le deuxième de la fratrie ?",
    answers: ["France", "Cameroun", "Allemagne", "Belgique"],
    correct: 2
  },
    {
    section: "Partie 2",
    sectionLabel: "Petits-enfants",
    question: "Quel est le nom de la conjointe du deuxième de la fratrie ?",
    answers: ["Michelle Simo", "Dorcas Simo ", "Anna Müller", "Michelle Kenfack"],
    correct: 0
  },
  {
    section: "Partie 2",
    sectionLabel: "Petits-enfants",
    question: "Quel est l'effectif des descendants directs du deuxième membre de la fratrie ?",
    answers: ["0", "1", "2", "3"],
    correct: 1
  },
  {
    section: "Partie 2",
    sectionLabel: "Petits-enfants",
    question: "Quel est le prénom du premier enfant du deuxième membre de la fratrie ?",
    answers: ["Michel", "Joshua", "Kylian", "Kayla"],
    correct: 0
  },
  {
    section: "Partie 2",
    sectionLabel: "Petits-enfants",
    question: "En quelle année est né le premier enfant du deuxième membre de la fratrie ?",
    answers: ["2023", "2024", "2025", "2026"],
    correct: 2
  },
  {
    section: "Partie 2",
    sectionLabel: "Petits-enfants",
    question: "Quel est l'effectif des descendants directs du troisième membre de la fratrie ?",
    answers: ["0", "1", "2", "3"],
    correct: 1
  },
  {
    section: "Partie 2",
    sectionLabel: "Petits-enfants",
    question: "Quel est le prénom du premier enfant du troisième membre de la fratrie ?",
    answers: ["Michel", "Kayla", "Louis", "Kylian"],
    correct: 3
  },
  {
    section: "Partie 2",
    sectionLabel: "Petits-enfants",
    question: "En quelle année est né le premier enfant du troisième membre de la fratrie ?",
    answers: ["2016", "2017", "2018", "2019"],
    correct: 1
  },
  {
    section: "Partie 2",
    sectionLabel: "Petits-enfants",
    question: "Dans quel pays réside actuellement le quatrième membre de la fratrie ?",
    answers: ["France", "Cameroun", "Allemagne", "Canada"],
    correct: 3
  },
  {
    section: "Partie 2",
    sectionLabel: "Petits-enfants",
    question: "En quelle année le quatrième membre de la fratrie s'est-il installé dans ce pays ?",
    answers: ["2021", "2022", "2023", "2024"],
    correct: 2 
  },
  {
    section: "Partie 2",
    sectionLabel: "Petits-enfants",
    question: "Quel est le nom de la conjointe du quatrième membre de la fratrie ?",
    answers: ["Audry", "Audrey", "Aude", "Audette"],
    correct: 1
  },
  {
    section: "Partie 2",
    sectionLabel: "Petits-enfants",
    question: "En quelle année leur union a-t-elle été célébrée ?",
    answers: ["2021", "2025", "2024", "2022"],
    correct: 1
  },
  {
    section: "Partie 2",
    sectionLabel: "Petits-enfants",
    question: "Quel est l'effectif des descendants directs du quatrième membre de la fratrie ?",
    answers: ["0", "1", "2", "3"],
    correct: 1
  },
  {
    section: "Partie 2",
    sectionLabel: "Petits-enfants",
    question: "Quel est le prénom du premier enfant du quatrième membre de la fratrie ?",
    answers: ["Kayla", "Nessa", "Joshua", "Michel"],
    correct: 0
  },
  {
    section: "Partie 2",
    sectionLabel: "Petits-enfants",
    question: "En quelle année est né le premier enfant du quatrième membre de la fratrie ?",
    answers: ["2021", "2022", "2023", "2024"],
    correct: 2
  },
  {
    section: "Partie 2",
    sectionLabel: "Petits-enfants",
    question: "Quel est l'effectif des descendants directs du cinquième membre de la fratrie ?",
    answers: ["0", "1", "2", "3"],
    correct: 0
  },

  // =========================
  // PARTIE 3 : PARENTS DU PÈRE
  // =========================
  {
    section: "Partie 3",
    sectionLabel: "Parents de Monsieur Anatole Mekem",
    question: "Quel est le nom de la mère du père de la famille ?",
    answers: ["Madame Morli", "Madame Lontsie", "Madame Emilienne", "Madame Dorothee"],
    correct: 0
  },
  {
    section: "Partie 3",
    sectionLabel: "Parents de Monsieur Anatole Mekem",
    question: "Quel est le nom du père du père de la famille ?",
    answers: ["Monsieur Maurice Mekem", "Monsieur Nzangue Maurice", "Monsieur Anatole Maurice", "Monsieur Seiging Maurice"],
    correct: 1
  },
  {
    section: "Partie 3",
    sectionLabel: "Parents de Monsieur Anatole Mekem",
    question: "En quelle année est née la mère du père de la famille ?",
    answers: ["1941", "1942", "1943", "1944"],
    correct: 2
  },
  {
    section: "Partie 3",
    sectionLabel: "Parents de Monsieur Anatole Mekem",
    question: "En quelle année est né le père du père de la famille ?",
    answers: ["1937", "1938", "1939", "1940"],
    correct: 2
  },
  {
    section: "Partie 3",
    sectionLabel: "Parents de Monsieur Anatole Mekem",
    question: "Dans quelle localité est née la mère du père de la famille ?",
    answers: ["Balessing", "Batcham", "Dschang", "Bafoussam"],
    correct: 1
  },
  {
    section: "Partie 3",
    sectionLabel: "Parents de Monsieur Anatole Mekem",
    question: "Dans quelle localité est né le père du père de la famille ?",
    answers: ["Balessing", "Batcham", "Dschang", "Bafoussam"],
    correct: 1
  },
  {
    section: "Partie 3",
    sectionLabel: "Parents de Monsieur Anatole Mekem",
    question: "Quelle activité principale exerçait la mère du père de la famille ?",
    answers: ["Commerçante", "Enseignante", "Ménagère", "Agricultrice"],
    correct: 2
  },
  {
    section: "Partie 3",
    sectionLabel: "Parents de Monsieur Anatole Mekem",
    question: "Quelle activité principale exerçait le père du père de la famille ?",
    answers: ["Fonctionnaire", "Homme d'affaires", "Enseignant", "Chauffeur"],
    correct: 1
  },

  // =========================
  // PARTIE 4 : PARENTS DE LA MÈRE
  // =========================
  {
    section: "Partie 4",
    sectionLabel: "Parents de Madame Lontsie Emilienne",
    question: "Quel est le nom de la mère de la mère de la famille ?",
    answers: ["Madame Suzane Dakoya", "Madame Morli", "Madame Emilienne", "Madame Kayla"],
    correct: 0
  },
  {
    section: "Partie 4",
    sectionLabel: "Parents de Madame Lontsie Emilienne",
    question: "Quel est le nom du père de la mère de la famille ?",
    answers: ["Monsieur Fopa", "Monsieur Nzangue Maurice", "Monsieur Anatole", "Monsieur Dakoya"],
    correct: 0
  },
  {
    section: "Partie 4",
    sectionLabel: "Parents de Madame Lontsie Emilienne",
    question: "En quelle année est née la mère de la mère de la famille ?",
    answers: ["1948", "1949", "1950", "1951"],
    correct: 2
  },
  {
    section: "Partie 4",
    sectionLabel: "Parents de Madame Lontsie Emilienne",
    question: "En quelle année est né le père de la mère de la famille ?",
    answers: ["1950", "1951", "1952", "1953"],
    correct: 2
  },
  {
    section: "Partie 4",
    sectionLabel: "Parents de Madame Lontsie Emilienne",
    question: "Dans quelle localité est née la mère de la mère de la famille ?",
    answers: ["Batcham", "Balessing", "Dschang", "Douala"],
    correct: 1
  },
  {
    section: "Partie 4",
    sectionLabel: "Parents de Madame Lontsie Emilienne",
    question: "Dans quelle localité est né le père de la mère de la famille ?",
    answers: ["Batcham", "Balessing", "Bafoussam", "Yaoundé"],
    correct: 1
  },
  {
    section: "Partie 4",
    sectionLabel: "Parents de Madame Lontsie Emilienne",
    question: "Quelle activité principale exerçait la mère de la mère de la famille ?",
    answers: ["Commerçante", "Ménagère", "Enseignante", "Agricultrice"],
    correct: 1
  },
  {
    section: "Partie 4",
    sectionLabel: "Parents de Madame Lontsie Emilienne",
    question: "Quelle activité principale exerçait le père de la mère de la famille ?",
    answers: ["Homme d'affaires", "Fonctionnaire", "Chauffeur", "Enseignant"],
    correct: 0
  }
];

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const endScreen = document.getElementById("end-screen");
const contactScreen = document.getElementById("contact-screen");

const nextBtn = document.getElementById("next-btn");
const prevBtn = document.getElementById("prev-btn");
const restartBtn = document.getElementById("restart-btn");
const menuBtn = document.getElementById("menu-btn");
const endMenuBtn = document.getElementById("end-menu-btn");

const questionCounter = document.getElementById("question-counter");
const scoreElement = document.getElementById("score");
const correctCountElement = document.getElementById("correct-count");
const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const feedbackElement = document.getElementById("feedback");
const finalMessage = document.getElementById("final-message");
const finalScoreValue = document.getElementById("final-score-value");
const finalTotalValue = document.getElementById("final-total-value");
const progressFill = document.getElementById("progress-fill");
const progressText = document.getElementById("progress-text");
const sectionName = document.getElementById("section-name");
const sectionBadge = document.getElementById("section-badge");
const partButtons = document.querySelectorAll(".part-btn");

const openContactBtn = document.getElementById("open-contact-btn");
const backHomeBtn = document.getElementById("back-home-btn");
const contactForm = document.getElementById("contact-form");
const contactFeedback = document.getElementById("contact-feedback");

let quizData = [];
let currentPart = "all";
let currentQuestionIndex = 0;
let score = 0;
let answered = false;
let correctAnswers = 0;
let userAnswers = [];

partButtons.forEach(button => {
  button.addEventListener("click", () => startQuiz(button.dataset.part));
});

nextBtn.addEventListener("click", goToNextQuestion);
prevBtn.addEventListener("click", goToPreviousQuestion);
restartBtn.addEventListener("click", () => startQuiz(currentPart));
menuBtn.addEventListener("click", returnToMenu);
endMenuBtn.addEventListener("click", returnToMenu);

openContactBtn.addEventListener("click", openContactScreen);
backHomeBtn.addEventListener("click", returnToMenuFromContact);
contactForm.addEventListener("submit", handleContactForm);

function buildQuizData(part) {
  if (part === "all") {
    return [...allQuestions];
  }
  return allQuestions.filter(q => q.section === part);
}

function startQuiz(part = "all") {
  currentPart = part;
  quizData = buildQuizData(part);
  currentQuestionIndex = 0;
  score = 0;
  correctAnswers = 0;
  answered = false;
  userAnswers = Array(quizData.length).fill(null);

  startScreen.classList.remove("active");
  endScreen.classList.remove("active");
  contactScreen.classList.remove("active");
  quizScreen.classList.add("active");

  updateScoreDisplay();
  showQuestion();
}

function returnToMenu() {
  quizScreen.classList.remove("active");
  endScreen.classList.remove("active");
  contactScreen.classList.remove("active");
  startScreen.classList.add("active");

  currentQuestionIndex = 0;
  score = 0;
  correctAnswers = 0;
  answered = false;
  quizData = [];
  userAnswers = [];

  updateScoreDisplay();
  progressFill.style.width = "0%";
  progressText.textContent = "0% complété";
}

function updateScoreDisplay() {
  scoreElement.textContent = score;
  correctCountElement.textContent = correctAnswers;
}

function showQuestion() {
  const currentQuestion = quizData[currentQuestionIndex];
  const currentNumber = currentQuestionIndex + 1;
  const progressPercent = Math.round((currentQuestionIndex / quizData.length) * 100);
  const savedAnswer = userAnswers[currentQuestionIndex];

  answersElement.innerHTML = "";
  feedbackElement.textContent = "";

  questionCounter.textContent = `${currentNumber} / ${quizData.length}`;
  questionElement.textContent = currentQuestion.question;
  sectionName.textContent = currentQuestion.section;
  sectionBadge.textContent = currentQuestion.sectionLabel;
  progressFill.style.width = `${progressPercent}%`;
  progressText.textContent = `${progressPercent}% complété`;

  prevBtn.classList.toggle("hidden", currentQuestionIndex === 0);

  currentQuestion.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.classList.add("answer-btn");
    button.textContent = answer;

    if (savedAnswer === null) {
      button.addEventListener("click", () => selectAnswer(index, button));
    } else {
      button.disabled = true;

      if (index === currentQuestion.correct) {
        button.classList.add("correct");
      }

      if (index === savedAnswer && savedAnswer !== currentQuestion.correct) {
        button.classList.add("wrong");
      }
    }

    answersElement.appendChild(button);
  });

  if (savedAnswer === null) {
    answered = false;
    nextBtn.classList.add("hidden");
  } else {
    answered = true;
    nextBtn.classList.remove("hidden");

    const correctAnswerText = currentQuestion.answers[currentQuestion.correct];
    if (savedAnswer === currentQuestion.correct) {
      feedbackElement.textContent = "Bonne réponse !";
      feedbackElement.style.color = "#22c55e";
    } else {
      feedbackElement.innerHTML = `Mauvaise réponse.<br>La bonne réponse était : <strong>${correctAnswerText}</strong>.`;
      feedbackElement.style.color = "#f8fafc";
    }
  }
}

function selectAnswer(selectedIndex, clickedButton) {
  if (answered) return;
  answered = true;

  const currentQuestion = quizData[currentQuestionIndex];
  const allButtons = answersElement.querySelectorAll(".answer-btn");
  const correctAnswerText = currentQuestion.answers[currentQuestion.correct];

  userAnswers[currentQuestionIndex] = selectedIndex;

  allButtons.forEach((button, index) => {
    button.disabled = true;

    if (index === currentQuestion.correct) {
      button.classList.add("correct");
    }
  });

  if (selectedIndex === currentQuestion.correct) {
    score++;
    correctAnswers++;
    updateScoreDisplay();
    feedbackElement.textContent = "Bonne réponse !";
    feedbackElement.style.color = "#22c55e";
  } else {
    clickedButton.classList.add("wrong");
    feedbackElement.innerHTML = `Mauvaise réponse.<br>La bonne réponse était : <strong>${correctAnswerText}</strong>.`;
    feedbackElement.style.color = "#f8fafc";
  }

  nextBtn.classList.remove("hidden");
}

function goToNextQuestion() {
  if (currentQuestionIndex < quizData.length - 1) {
    currentQuestionIndex++;
    showQuestion();
  } else {
    showFinalScreen();
  }
}

function goToPreviousQuestion() {
  if (currentQuestionIndex > 0) {
    currentQuestionIndex--;
    showQuestion();
  }
}

function showFinalScreen() {
  quizScreen.classList.remove("active");
  endScreen.classList.add("active");

  progressFill.style.width = "100%";
  progressText.textContent = "100% complété";

  finalScoreValue.textContent = score;
  finalTotalValue.textContent = quizData.length;

  let appreciation = "";

  if (score === quizData.length) {
    appreciation = "Excellent ! Tu maîtrises parfaitement cette partie du patrimoine familial.";
  } else if (score >= Math.ceil(quizData.length * 0.75)) {
    appreciation = "Très bon niveau. Les informations familiales sont bien retenues.";
  } else if (score >= Math.ceil(quizData.length * 0.5)) {
    appreciation = "Bon résultat. Quelques révisions permettront une maîtrise complète.";
  } else {
    appreciation = "Il faut encore s’entraîner pour mieux retenir les informations familiales.";
  }

  finalMessage.textContent = `Tu as obtenu ${score} / ${quizData.length}. ${appreciation}`;
}

function openContactScreen() {
  startScreen.classList.remove("active");
  quizScreen.classList.remove("active");
  endScreen.classList.remove("active");
  contactScreen.classList.add("active");
}

function returnToMenuFromContact() {
  contactScreen.classList.remove("active");
  startScreen.classList.add("active");
  contactFeedback.textContent = "";
  contactForm.reset();
}

function handleContactForm(event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const subject = document.getElementById("subject").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !subject || !message) {
    contactFeedback.textContent = "Veuillez remplir tous les champs.";
    contactFeedback.style.color = "#ef4444";
    return;
  }

  contactFeedback.textContent = "Message prêt à être envoyé.";
  contactFeedback.style.color = "#22c55e";
}