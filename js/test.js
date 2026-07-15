const quizQuestions = [
    {
        question: "Человек упал, бьется в судорогах, изо рта идет пена. Ваши первые действия?",
        options: [
            "Разжать челюсти и засунуть ложку/палец в рот, чтобы он не проглотил язык.",
            "Придерживать голову, подложив мягкое, убрать опасные предметы вокруг и засечь время.",
            "Прижать человека всем телом к полу, чтобы остановить судороги."
        ],
        correct: 1,
        image: "assets/1.png", 
        explanation: "Разжимать челюсти силой категорически запрещено — это ломает зубы и челюсть пострадавшего. Язык заглотить в этот момент физически невозможно. Самое главное — защитить голову от ударов о землю."
    },
    {
        question: "Вы обнаружили человека без сознания. Проверили дыхание — он не дышит. Что делать?",
        options: [
            "Ждать приезда скорой помощи, не трогая пострадавшего.",
            "Срочно вызвать скорую (103 или 112) и немедленно начать компрессии грудной клетки (30 нажатий).",
            "Попытаться нащупать пульс на запястье или шее в течение 5 минут."
        ],
        correct: 1,
        image: "assets/2.png",
        explanation: "Без кислорода мозг человека погибает за 5-7 минут. Терять время на долгий поиск пульса нельзя. Нужно экстренно вызывать скорую и сразу начинать ритмичные нажатия на грудину (СЛР)."
    },
    {
        question: "Ваш друг сильно обжёг руку кипятком, кожа покраснела, появились крупные волдыри. Чем обработать?",
        options: [
            "Охладить под холодной проточной водой 15-20 минут и наложить чистую влажную повязку.",
            "Смазать подсолнечным маслом, жирной сметаной или мазью.",
            "Проколоть волдыри и залить рану спиртом, йодом или зеленкой."
        ],
        correct: 0,
        image: "burn.jpg",
        explanation: "Только холодная вода! Любые жиры (масло, сметана) создают на коже плёнку, которая запечатывает тепло внутри тканей, делая ожог ещё глубже. Волдыри прокалывать нельзя, чтобы не занести инфекцию."
    },
    {
        question: "У человека артериальное кровотечение (обильная кровь бьет пульсирующим фонтаном). Куда накладывать жгут?",
        options: [
            "Прямо на саму открытую рану.",
            "Ниже места ранения, как можно ближе к кисти или стопе.",
            "Выше раны, обязательно на одежду или ткань, указав точное время наложения."
        ],
        correct: 2,
        image: "bleed.jpg",
        explanation: "Артериальная кровь под большим давлением течёт от сердца к конечностям. Чтобы перекрыть этот поток, жгут накладывается строго выше раны. Ткань под жгутом нужна, чтобы не защемить кожу, а записка с временем спасёт конечность от ампутации."
    }
];

let currentQuestionIndex = 0;
let score = 0;
let timer;
let timeLeft = 20;

// Элементы интерфейса
const startBox = document.getElementById('start-box');
const questionBox = document.getElementById('question-box');
const resultBox = document.getElementById('result-box');
const startQuizBtn = document.getElementById('start-quiz-btn');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const timerCount = document.getElementById('timer-count');
const quizImg = document.getElementById('quiz-img');
const imgContainer = quizImg ? quizImg.parentElement : null;
const resultText = document.getElementById('result-text');
const restartBtn = document.getElementById('restart-btn');

// Клик по кнопке «Начать симуляцию»
if (startQuizBtn) {
    startQuizBtn.addEventListener('click', () => {
        startBox.classList.add('hidden');
        questionBox.classList.remove('hidden');
        currentQuestionIndex = 0;
        score = 0;
        loadQuestion();
    });
}

function startTimer() {
    timeLeft = 20;
    timerCount.textContent = timeLeft;
    clearInterval(timer);
    
    timer = setInterval(() => {
        timeLeft--;
        timerCount.textContent = timeLeft;
        if (timeLeft <= 0) {
            clearInterval(timer);
            autoTimeOut();
        }
    }, 1000);
}

function loadQuestion() {
    optionsContainer.innerHTML = '';
    
    // Удаляем старые разборы и кнопки «Далее»
    const oldElements = questionBox.querySelectorAll('.explanation-text, .btn-cta');
    oldElements.forEach(el => el.remove());

    let currentQuestion = quizQuestions[currentQuestionIndex];
    questionText.textContent = `${currentQuestionIndex + 1}. ${currentQuestion.question}`;
    
    // Показываем картинку, если она есть
    if (currentQuestion.image && quizImg) {
        quizImg.src = currentQuestion.image;
        if (imgContainer) imgContainer.style.display = "block";
    } else if (imgContainer) {
        imgContainer.style.display = "none";
    }

    // Рендерим ответы
    currentQuestion.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.className = 'btn';
        button.style.width = '100%';
        button.style.textAlign = 'left';
        button.textContent = option;
        button.addEventListener('click', () => checkAnswer(index, button));
        optionsContainer.appendChild(button);
    });

    startTimer();
}

function checkAnswer(selectedIndex, selectedButton) {
    clearInterval(timer);
    const currentQuestion = quizQuestions[currentQuestionIndex];
    const buttons = optionsContainer.querySelectorAll('.btn');
    
    buttons.forEach(btn => btn.disabled = true);
    
    if (selectedIndex === currentQuestion.correct) {
        selectedButton.style.background = 'linear-gradient(135deg, #22c55e 0%, #15803d 100%)';
        selectedButton.style.borderColor = '#22c55e';
        score++;
    } else {
        selectedButton.style.background = 'linear-gradient(135deg, #ef4444 0%, #b91c1c 100%)';
        selectedButton.style.borderColor = '#ef4444';
        buttons[currentQuestion.correct].style.background = 'linear-gradient(135deg, #22c55e 0%, #15803d 100%)';
        buttons[currentQuestion.correct].style.borderColor = '#22c55e';
    }
    
    showExplanation(currentQuestion.explanation);
}

function autoTimeOut() {
    const currentQuestion = quizQuestions[currentQuestionIndex];
    const buttons = optionsContainer.querySelectorAll('.btn');
    buttons.forEach(btn => btn.disabled = true);
    
    buttons[currentQuestion.correct].style.background = 'linear-gradient(135deg, #22c55e 0%, #15803d 100%)';
    buttons[currentQuestion.correct].style.borderColor = '#22c55e';
    
    showExplanation(`Время вышло! Вы не успели принять решение вовремя. ${currentQuestion.explanation}`);
}

function showExplanation(text) {
    const expDiv = document.createElement('p');
    expDiv.className = 'explanation-text';
    expDiv.style.marginTop = '20px';
    expDiv.style.color = '#cbd5e1';
    expDiv.style.lineHeight = '1.5';
    expDiv.innerHTML = `<strong style="color: var(--accent-neon);">Разбор ситуации:</strong> ${text}`;
    questionBox.appendChild(expDiv);
    
    const nextBtn = document.createElement('button');
    nextBtn.className = 'btn-cta';
    nextBtn.style.marginTop = '20px';
    nextBtn.style.border = 'none';
    nextBtn.textContent = currentQuestionIndex < quizQuestions.length - 1 ? "Следующий вопрос" : "Показать результаты";
    
    nextBtn.addEventListener('click', () => {
        currentQuestionIndex++;
        if (currentQuestionIndex < quizQuestions.length) {
            loadQuestion();
        } else {
            showResults();
        }
    });
    
    questionBox.appendChild(nextBtn);
}

function showResults() {
    clearInterval(timer);
    questionBox.classList.add('hidden');
    resultBox.classList.remove('hidden');
    
    let evaluation = score === quizQuestions.length ? 
        "🎉 Сверх-круто! Ты настоящий спасатель, все алгоритмы усвоены на 100%." : "⚠️ Стоит повторить теорию на главной странице.";
                
    resultText.innerHTML = `Вы правильно ответили на <strong>${score}</strong> из <strong>${quizQuestions.length}</strong> ситуаций.<br><br>${evaluation}`;
}

if (restartBtn) {
    restartBtn.addEventListener('click', () => {
        resultBox.classList.add('hidden');
        startBox.classList.remove('hidden');
    });
}