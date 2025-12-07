// import React, { useEffect, useState } from 'react'

// const Debouncing = () => {
//     const [getValue,setValue]=useState('')
//     const [text,setText]=useState('')
//     function handleChange(e){
//         setValue(e.target.value)
//     }
//     useEffect(()=>{
//         const timer=setTimeout(()=>{
//             console.log("Updated ui")
//             setText(getValue)
//         },1000)
//         return ()=>clearTimeout(timer)
//     },[getValue])
//   return (
//     <div>
//         <input type="text" onChange={handleChange}/>
//         <div>{text}</div>
//     </div>
//   )
// }

// export default Debouncing

// import { debounce } from 'lodash'
// import React, { useCallback, useState } from 'react'

// const Debouncing = () => {
//     const [getValue,setValue]=useState('')
//     const result=useCallback(
//         debounce((query)=>{
//             console.log("API Update")
//         },1000),[]
//     )
//     function handleChange(e){
//         setValue(e.target.value)
//         result(e.target.value)
//     }
//   return (
//     <div>
//         <input type="text" onChange={handleChange} />
//         <p>{getValue}</p>
//     </div>
//   )
// }

// export default Debouncing


// import { debounce } from 'lodash'
// import React, { useCallback, useEffect,useState } from 'react'

// const Debouncing = () => {
//     const [getValue,setValue]=useState(' ')
//     const debounceFn=useCallback(debounce((query)=>{
//         console.log("API CALL WITH",query)
//     },500),[])
//     useEffect(()=>{
//         debounceFn(getValue)
//         return ()=>{
//             debounceFn.cancel()
//         }
//     },[getValue,debounceFn])
    
//   return (
//     <div>
//         <input type="text" onChange={(e)=>setValue(e.target.value)} />
//         <div>{getValue}</div>
//     </div>
//   )
// }

// export default Debouncing;

// import { debounce } from 'lodash'
// import React, { useCallback } from 'react'

// const Debouncing = () => {
//     const debouncedFn=useCallback(debounce(()=>{
//         console.log("Button Clicked")
//     },500),[]);
//   return (
//     <div>
//         <button onClick={debouncedFn}>Click Me</button>
//     </div>
//   )
// }

// export default Debouncing

import React, { useEffect, useState } from 'react'

const Debouncing = () => {
    const [count,setCount]=useState(0)
    function handleClick(e){
        setCount(count=>count+1)
    }
    useEffect(()=>{
        console.log("API CALL WITH",count)
    },[count])
  return (
    <div>
        <p>Counter:{count}</p>
        <button onClick={handleClick}>Increment</button>
    </div>
  )
}

export default Debouncing