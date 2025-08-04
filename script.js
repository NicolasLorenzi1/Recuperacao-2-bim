const quizData = [
    {
      question: "quanto é 3 vezes 5?",
      options: ["15", "20", "9", "6"],
      answer: "15"
    },
    {
      question: "quanto e 4 vezes 20?",
      options: ["70", "23", "56", "80"],
      answer: "80"
    },
    {
      question: "quanto é 4 menos 2",
      options: ["3", "7", "2", "1"],
      answer: "2"
    }, 
    {
      question: "quanto e 6 menos 8",
      options: ["2", "4", "-3", "-2"],
      answer: "-2"
    },
    {
    question: "quanto e 5 mais 7",
      options: ["11", "10", "12", "8"],
      answer: "12"
    },
    {
      question: "quanto e 15 divido por 3?",
      options: ["2", "3", "5", "9"],
      answer: "5"
    }
  ];
  
  const questionElement = document.getElementById("question");
  const optionsElement = document.getElementById("options");
  const submitButton = document.getElementById("submit");
  const questions = [];
  const contador = 0;
  
  let currentQuestion = 0;
  let score = 0;
  
  function showQuestion() {
    const question = quizData[currentQuestion];
    questionElement.innerText = question.question;
  
    optionsElement.innerHTML = "";
    question.options.forEach(option => {
      const button = document.createElement("button");
      button.innerText = option;
      optionsElement.appendChild(button);
      button.addEventListener("click", selectAnswer);
    });
    salvarNoLocalStorage()
  }
  
  function selectAnswer(e) {
    const selectedButton = e.target;
    const answer = quizData[currentQuestion].answer;
  
    if (selectedButton.innerText === answer) {
      score++;
      questions.push(currentQuestion + 1);
    }
  
    currentQuestion++;
  
    if (currentQuestion < quizData.length) {
      showQuestion();
    } else {
      showResult();
    }
  }
  
  function showResult() {
    quiz.innerHTML = `
      <h1>Quiz completo!</h1>
      <p>Sua pontuação: ${score}/${quizData.length}</p>
      <p>Voce acertou as seguintes questoes: ${questions.toString()}</p>
    `;
  }

  function salvarNoLocalStorage() {
    localStorage.setItem('questions', JSON.stringify(questions));
    let questionsString = localStorage.getItem('questions');
    let questionsObj = JSON.parse(questionsString);
    console.log(questionsObj); 
}


  showQuestion();