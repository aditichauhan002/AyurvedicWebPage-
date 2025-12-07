import React, { useEffect, useState } from "react";

const Timer = () => {
  const [leftTime, setLeftTime] = useState(6);
  const [displayTime,setDisplayTime]=useState('')

  //left Time Logic
  useEffect(() => {
    let intervalId = setInterval(() => {
      setLeftTime((prev) => {
        if (prev <=0) {
          clearInterval(intervalId);
          // setIsOver(true)
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => {
      clearInterval(intervalId);
    };
  }, []);


  //Time formate logic
  useEffect(()=>{
    if(leftTime===0){
      setIsOver(true);
    }
    let formatedTime=(`${(Math.floor(leftTime/60)).toString().padStart(2,0)}:${(leftTime%60).toString().padStart(2,0)}`)
    setDisplayTime(formatedTime)
  },[leftTime])

  return <div>⏱️ Time Left :{displayTime}</div>;
};

export default Timer;
