import React, { useState } from 'react';
import './QuizPage.css';

const quizQuestions = [
  {
    question: 'What excites you the most?',
    options: ['Building apps', 'Solving data problems', 'Creating AI'],
  },
  {
    question: 'Which skill are you strongest in?',
    options: ['JavaScript', 'Python', 'Math'],
  },
  {
    question: 'What’s your ideal project?',
    options: ['Website', 'Dashboard', 'AI Model'],
  }
];

const getRecommendation = (answers) => {
  if (answers.includes('Creating AI') || answers.includes('AI Model')) {
    return 'AI Engineer';
  } else if (answers.includes('Solving data problems') || answers.includes('Dashboard')) {
    return 'Data Scientist';
  } else {
    return 'Web Developer';
  }
};

const QuizPage = () => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [result, setResult] = useState('');

  const handleNext = (option) => {
    const updatedAnswers = [...answers, option];
    setAnswers(updatedAnswers);
    if (step < quizQuestions.length - 1) {
      setStep(step + 1);
    } else {
      setResult(getRecommendation(updatedAnswers));
    }
  };

  return (
    <div className="quiz-container">
      <h1>AI Career Quiz</h1>
      {result ? (
        <div className="result-card">
          <h2>Your Recommended Career:</h2>
          <p>{result}</p>
        </div>
      ) : (
        <div className="quiz-card">
          <h2>{quizQuestions[step].question}</h2>
          <div className="options">
            {quizQuestions[step].options.map((opt, idx) => (
              <button key={idx} onClick={() => handleNext(opt)}>
                {opt}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default QuizPage;
