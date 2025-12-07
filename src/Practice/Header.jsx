import React, { useState } from 'react'

const Header = (props) => {
  const [headerData,setHeaderData]=useState("Header ka data")
  function news(){
    props.func(headerData)
  }
  return (
    <div onClick={news} className='bg-primary h-50 p-3 text-white'>

        Header
       {props.data}
    </div>
  )
}

export default Header;