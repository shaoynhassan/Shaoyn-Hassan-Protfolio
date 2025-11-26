import React from 'react'
import HeroSection from '../components/HeroSection'
import BlurBlob from './../components/BlurBlob';

function Home() {
  return (
    <div className='h-screen'>
        <BlurBlob position={{ top:"35%", left:"20%" }} size={{ width:"25%", height:"30%"}} ></BlurBlob>
        <BlurBlob position={{ top:"70%", left:"50%" }} size={{ width:"25%", height:"30%"}} ></BlurBlob>
        <HeroSection></HeroSection>
      
    </div>
  )
}

export default Home
