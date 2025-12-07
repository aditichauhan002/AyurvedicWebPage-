import React from 'react'

const Footer = (props) => {
  return (
    <div className='bg-warning p-4 text-white'>
        Footer
        {props.data}
    </div>
  )
}

export default Footer