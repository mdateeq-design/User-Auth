document.addEventListener('DOMContentLoaded', () => {
  const users = JSON.parse(localStorage.getItem('users')) || {};

  document.getElementById('switch-to-signup').onclick = (e) => {
    e.preventDefault();
    document.getElementById('login-form').style.display = 'none';
    document.getElementById('signup-form').style.display = 'block';
  };
  document.getElementById('switch-to-login').onclick = (e) => {
    e.preventDefault();
    document.getElementById('signup-form').style.display = 'none';
    document.getElementById('login-form').style.display = 'block';
  };

  document.getElementById('signup-form').onsubmit = (e) => {
    e.preventDefault();
    const email = document.getElementById('signup-email').value.trim();
    const password = document.getElementById('signup-password').value;
    const confirm = document.getElementById('signup-confirm').value;

    if (password !== confirm) {
      shakeForm('signup-form');
      return feedback('signup-form', 'Passwords do not match!', false);
    }
    if (users[email]) {
      shakeForm('signup-form');
      return feedback('signup-form', 'User already exists!', false);
    }
    users[email] = password;
    localStorage.setItem('users', JSON.stringify(users));
    feedback('signup-form', 'Signup successful! Login now.', true);
    setTimeout(() => {
      document.getElementById('signup-form').style.display = 'none';
      document.getElementById('login-form').style.display = 'block';
      clearFeedback('signup-form');
    }, 700);
  };

  document.getElementById('login-form').onsubmit = (e) => {
    e.preventDefault();
    const email = document.getElementById('login-email').value.trim();
    const password = document.getElementById('login-password').value;
    if (users[email] && users[email] === password) {
      localStorage.setItem('loggedInUser', email);
      showDashboard();
    } else {
      shakeForm('login-form');
      feedback('login-form', 'Invalid credentials!', false);
    }
  };

  document.getElementById('logout').onclick = () => {
    localStorage.removeItem('loggedInUser');
    document.getElementById('dashboard').style.display = 'none';
    document.getElementById('auth-container').style.display = 'block';
    clearFeedback('login-form');
    clearFeedback('signup-form');
    document.getElementById('login-form').style.display = 'block';
    document.getElementById('signup-form').style.display = 'none';
  };

  if (localStorage.getItem('loggedInUser')) showDashboard();

  function showDashboard() {
    document.getElementById('auth-container').style.display = 'none';
    document.getElementById('dashboard').style.display = 'block';
    clearFeedback('login-form');
    clearFeedback('signup-form');
  }

  function shakeForm(formId) {
    const form = document.getElementById(formId);
    form.classList.add('shake');
    setTimeout(() => form.classList.remove('shake'), 350);
  }

  function feedback(formId, msg, success) {
    let el = document.getElementById(formId).querySelector('.feedback');
    if (!el) {
      el = document.createElement('div');
      el.className = 'feedback';
      document.getElementById(formId).appendChild(el);
    }
    el.textContent = msg;
    el.style.color = success ? 'var(--success)' : 'var(--error)';
    el.style.marginTop = '8px';
    el.style.fontWeight = 'bold';
  }

  function clearFeedback(formId) {
    let el = document.getElementById(formId).querySelector('.feedback');
    if (el) el.remove();
  }

  // Quiz logic
  const quizQuestions = [
    { question: 'What does HTML stand for?', answer: 'hypertext markup language' },
    { question: 'CSS property for text color?', answer: 'color' },
    { question: 'JS method to add event listener?', answer: 'addEventListener' }
  ];
  let currentQuizIndex = 0;
  let correctAnswers = 0;

  function startQuiz() {
    document.getElementById('quiz-progress').textContent = `Question ${currentQuizIndex + 1}/${quizQuestions.length}`;
    if (currentQuizIndex < quizQuestions.length) {
      document.getElementById('quiz-question').textContent = quizQuestions[currentQuizIndex].question;
      document.getElementById('quiz-answer').value = '';
      document.getElementById('quiz-feedback').textContent = '';
      document.getElementById('quiz-feedback').className = '';
    } else {
      document.getElementById('quiz-section').style.display = 'none';
      document.getElementById('deploy-status').textContent =
        correctAnswers === quizQuestions.length
          ? '🎉 Quiz aced! Bonus unlocked!'
          : `Quiz score: ${correctAnswers}/${quizQuestions.length}`;
    }
  }

  document.getElementById('submit-quiz').onclick = () => {
    const ans = document.getElementById('quiz-answer').value.toLowerCase().trim();
    const rightAns = quizQuestions[currentQuizIndex].answer.toLowerCase();
    if (ans === rightAns) {
      correctAnswers++;
      showQuizFeedback('Correct!', true);
      currentQuizIndex++;
      setTimeout(startQuiz, 600);
    } else {
      showQuizFeedback('Wrong! Try again.', false);
    }
  };

  function showQuizFeedback(msg, success) {
    const el = document.getElementById('quiz-feedback');
    el.textContent = msg;
    el.className = success ? 'correct' : 'incorrect';
  }

  // Deploy Project
  document.getElementById('deploy-form').onsubmit = (e) => {
    e.preventDefault();
    const name = document.getElementById('project-name').value.trim();
    const desc = document.getElementById('project-desc').value.trim();
    if (name && desc) {
      document.getElementById('deploy-status').textContent =
        `🚀 Deploying "${name}"... Success! 🟢 \n${desc}`;
      document.getElementById('quiz-section').style.display = 'block';
      currentQuizIndex = 0;
      correctAnswers = 0;
      startQuiz();
    } else {
      document.getElementById('deploy-status').textContent = 'Please fill out all fields!';
      document.getElementById('deploy-status').style.color = 'var(--error)';
      setTimeout(() => document.getElementById('deploy-status').style.color = 'var(--success)', 900);
    }
  };
});
