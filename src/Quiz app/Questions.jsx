import React, { useState } from "react";
import questions from "./questions.json";
const Questions = ({setIsOver,setScore}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
 
  const handelOptionClick=(selectedOption)=>{
    if(selectedOption===questions[currentIndex].answer){
        setScore(prev=>prev+1)
    }
    if(currentIndex<questions.length-1){
         setCurrentIndex(prev=>prev+1)
    }
    else{
        setIsOver(true);
    }
  }
  return (
    <div>
      <h2 className="mt-8 mb-4 ">{questions[currentIndex].question}</h2>
      <div className="d-flex flex-column gap-3 w-25 ">
        {questions[currentIndex].options.map((option) => {
          return <button key={option} onClick={()=>handelOptionClick(option)}>{option}</button>;
        })}
      </div>
    </div>
  );
};

export default Questions;
