import React from 'react'

const ChildComponent=React.memo((props)=> {
    console.log("Updated UI")
  return (
    <div>
        <button onClick={props.buttonFunction}>{props.buttonClick}</button>
    </div>
  )
}
);
export default ChildComponent