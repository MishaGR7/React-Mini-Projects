import './index.scss';
import React from 'react';
import { useState } from 'react';
const questions = [
  {
    title: 'First ... ?',
    variants: ['1', '2', '3'],
    correct: 0,
  },
  {
    title: 'Second ... ',
    variants: ['1', '2', '3'],
    correct: 1,
  },
  {
    title: 'Third ... ',
    variants: [
      '1',
      '2',
      '3',
    ],
    correct: 2,
  },
];

function Result({ correct }) {
  return (
    <div className="result">
      <img src="https://cdn-icons-png.flaticon.com/512/2278/2278992.png" />
      <h2>You guessed {correct} answers out of {questions.length}</h2>
      <a href='/'><button>Try again</button></a>
    </div>
  );
}

function Game({ step, question, onClickVariant }) {
  const percentage = Math.round((step / questions.length) * 100);
  return (
    <>
      <div className="progress">
        <div style={{ width: `${percentage}%` }} className="progress__inner"></div>
      </div>
      <h1>{question.title}</h1>
      <ul>
        {
          question.variants.map((text, index) => <li onClick={() => onClickVariant(index)} key={text}>{text}</li>)
        }
      </ul>
    </>
  );
}

function App() {
  const [step, setStep] = useState(0);
  const question = questions[step];
  
  const [correct, setCorrect] = useState(0);
  const onClickVariant = (index) => {
    console.log(index);
    setStep(step + 1);
    if(index === question.correct) {
      setCorrect(correct + 1);
    }
  }

  return (
    <div className="App">
      {
        step !== questions.length ? <Game step={step} question={question} onClickVariant={onClickVariant} /> 
        : <Result correct={correct} />
      }
    </div>
  );
}

export default App;
