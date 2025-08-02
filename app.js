    const questions = [
      {
        question: "What does HTML stand for?",
        options: [
          "Hyper Text Markup Language",
          "Home Tool Markup Language",
          "Hyperlinks and Text Markup Language",
          "Hyperlinking Text Modules Language"
        ],
        correct: 0
      },
      {
        question: "Which language is used for styling web pages?",
        options: [
          "HTML",
          "JQuery",
          "CSS",
          "XML"
        ],
        correct: 2
      },
      {
        question: "Which is not a JavaScript framework?",
        options: [
          "React",
          "Angular",
          "Vue",
          "Django"
        ],
        correct: 3
      }
    ];

    let currentQuestion = 0;
    let score = 0;

    function loadQuestion() {
      const q = questions[currentQuestion];
      document.getElementById("question").textContent = q.question;
      const options = document.getElementsByName("answer");
      options.forEach((opt, i) => {
        opt.checked = false;
        opt.nextSibling.textContent = q.options[i];
      });
    }

    function nextQuestion() {
      const selected = document.querySelector('input[name="answer"]:checked');
      if (!selected) {
        alert("Please select an answer before continuing.");
        return;
      }

      if (parseInt(selected.value) === questions[currentQuestion].correct) {
        score++;
      }

      currentQuestion++;

      if (currentQuestion < questions.length) {
        loadQuestion();
      } else {
        document.querySelector(".quiz-container").innerHTML = `
          <h2>Quiz Completed!</h2>
          <p>Your score: ${score} out of ${questions.length}</p>
        `;
      }
    }


    loadQuestion();  // Load the first question initially
