const questions = [
  {
    question: 'What year was the Nigeria Security and Civil Defence Corps (NSCDC) established?',
    options: ['1967', '1970', '2003', '1999'],
    answer: 2
  },
  {
    question: 'Which ministry oversees the operations of the CDCFIB?',
    options: ['Ministry of Defence', 'Ministry of Interior', 'Police Affairs', 'Ministry of Justice'],
    answer: 1
  },
  {
    question: 'The core duty of the Civil Defence Corps includes what?',
    options: ['Tax collection', 'Firefighting', 'Protection of lives and property', 'Issuing ID cards'],
    answer: 2
  },
  {
    question: 'Which of these agencies is NOT under CDCFIB?',
    options: ['Nigeria Police Force', 'Nigerian Correctional Service', 'Federal Fire Service', 'Nigeria Immigration Service'],
    answer: 0
  },
  {
    question: 'Who is the current Commandant General of NSCDC (2025)?',
    options: ['Ahmed Abubakar Audi', 'Mohammed Buba Marwa', 'Usman Baba Alkali', 'Olubunmi Tunji-Ojo'],
    answer: 0
  }
];

let currentQuestion = 0;
let score = 0;
let selectedAnswers = new Array(questions.length).fill(null);

const questionElement = document.getElementById('question');
const optionsElement = document.getElementById('options');
const resultElement = document.getElementById('result');
const nextButton = document.getElementById('next');
const prevButton = document.getElementById('prev');
const submitButton = document.getElementById('submit');
const timerElement = document.getElementById('time');

function loadQuestion() {
  const q = questions[currentQuestion];
  questionElement.textContent = `${currentQuestion + 1}. ${q.question}`;
  optionsElement.innerHTML = '';
  q.options.forEach((opt, index) => {
    const li = document.createElement('li');
    li.textContent = opt;
    li.onclick = () => selectOption(index);
    if (selectedAnswers[currentQuestion] === index) li.style.background = '#a5b4fc';
    optionsElement.appendChild(li);
  });
}

function selectOption(index) {
  selectedAnswers[currentQuestion] = index;
  loadQuestion();
}

nextButton.onclick = () => {
  if (currentQuestion < questions.length - 1) {
    currentQuestion++;
    loadQuestion();
  }
};

prevButton.onclick = () => {
  if (currentQuestion > 0) {
    currentQuestion--;
    loadQuestion();
  }
};

submitButton.onclick = () => {
  score = selectedAnswers.reduce((total, ans, i) =>
    ans === questions[i].answer ? total + 1 : total, 0);
  resultElement.textContent = `You scored ${score} out of ${questions.length}`;
};

// Timer 10 minutes
let timeLeft = 600;
const timer = setInterval(() => {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  timerElement.textContent = `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  if (timeLeft <= 0) {
    clearInterval(timer);
    submitButton.click();
  }
  timeLeft--;
}, 1000);

loadQuestion();

