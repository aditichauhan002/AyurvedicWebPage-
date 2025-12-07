import React, { useCallback, useState } from "react";
import ChildComponent from "./ChildComponent";
const UseCallback = () => {
  const [count, setCount] = useState(0);
  const handleClick = useCallback(() => {
    setCount(count=> count + 1);
  }, []);
  return (
    <div>
      <div>count={count}</div>
      <div>
        <button onClick={handleClick}>Increment</button>
      </div>
      <ChildComponent
        buttonClick={"Click Me2"}
        buttonFunction={handleClick}
      ></ChildComponent>
    </div>
  );
};

export default UseCallback;
