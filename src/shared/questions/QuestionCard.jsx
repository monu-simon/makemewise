import React from 'react'

const QuestionCard = ({ key, question, onAnswerSelect }) => {
  return (
    <div className='question-container'>
      <h1 className='question-title'>{question.question}</h1>
      <p className='question-description'>{question.questionDescription}</p>
      <div className="question-options">
        {
          question.options.map((option) => {
            return (<button className='option' onClick={() => onAnswerSelect(option)} >
              {option}
            </button>)
          })
        }
      </div>
    </div>
  )
}

export default QuestionCard