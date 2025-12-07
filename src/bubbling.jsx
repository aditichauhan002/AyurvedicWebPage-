import React from 'react'

const Bubbling = () => {
    function handleClick(e){
        console.log("Grand")

    }
    function handleParentClick(e){
        e.stopPropagation() 
        console.log("Parent")
    }
    function handleChildClick(e){
        e.stopImmediatePropagation() 
        console.log("Child")
        
    }
  return (
    <div>
        <div onClick={handleClick}>Grandparent
            <div onClick={handleParentClick}>Parent
                <div onClick={handleChildClick}>Child</div>
            </div>
        </div>
    </div>
  )
}

export default Bubbling