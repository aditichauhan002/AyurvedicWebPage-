import React from 'react'
import { useState ,useEffect} from 'react'
const Counter = () => {
    const[counter,setCounter]=useState(10)

    useEffect(()=>{
        if(counter===0) return;

        const timer=setInterval(()=>{
            setCounter(prev=>prev-1)
        },1000);
        return()=>clearInterval(timer);
    },[counter])
  return (
    <>
    <div style={{fontSize:"24px",textAlign:"center",marginTop:"20px"}}>
        <h1>{counter}</h1>
    </div>
    </>
   
  )
}

export default Counter;