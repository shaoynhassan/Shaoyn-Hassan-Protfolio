import React from 'react'
import Navbar from './components/Navbar'
import { Outlet } from 'react-router'
import Footer from './components/Footer'

function Roots() {
  return (
    <div>
      <Navbar></Navbar>
     <div className='mt-25 md:mt-30 lg:mt-44 '>
         <Outlet></Outlet>
     </div>
      <Footer></Footer>
    </div>
  )
}

export default Roots
