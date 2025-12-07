import React from 'react'
import Hero from './Hero'
import About from './About'

const Layout = (props) => {
  return (
    <div className='h-50 bg-success p-5  text-white'>
        Layout
        {props.data}
        <Hero/>
        <About/>
    </div>
  )
}

export default Layout