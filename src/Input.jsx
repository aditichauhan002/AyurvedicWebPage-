import { useState } from "react";
function TwoWayBinding() {
    const [name,setName]=useState('')
  return (
    <>
      <input type="text" value={name} id="1" onChange={(e)=>setName(e.target.value)} />
      <h1>Your Text :- {name}</h1>
    </>
  );
}

export default TwoWayBinding;