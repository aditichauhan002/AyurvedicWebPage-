import React from 'react'
import { useState,useEffect } from 'react'
const ChangeTitle = () => {
    const [counter,setCounter]=useState(0);
     function updateCount(){
        setCounter(counter+1)
     }
    useEffect(()=>{
      document.title=`counter : ${counter}`
    },[counter])
  return (
    <div>
       <button onClick={updateCount}>{counter}</button>
    </div>
  )
}

export default ChangeTitle