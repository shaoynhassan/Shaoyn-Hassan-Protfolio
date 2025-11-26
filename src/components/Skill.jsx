import React from 'react'
import react1 from '../assets/react.svg';
import tailwind from '../assets/tailwind.svg';
import java from '../assets/javascript.svg';
import html from '../assets/html.svg';
import css from '../assets/css.svg';
import { SiNextdotjs } from 'react-icons/si';
import git from '../assets/git.svg';
import vscode from '../assets/vscode.svg';
import figma from '../assets/figma.svg';
import github from '../assets/github.svg';
import vercel from '../assets/vercel.svg';
import netlify from '../assets/netlify.svg';


function Skill() {
  return (
    <>
    <div>
        <div>
            <h1 className='text-4xl font-semibold pb-10'>
              My Skills
            </h1>
            <p className='leading-8 font-poppins text-white/70 mb-5'>I have recently completed 4 months MERN stack course training from Bd Calling It Ltd. I have mastered HTML, CSS, Javascript, React JS, Tailwind CSS, Next.js .</p>
         </div>
         <div className='grid grid-cols-1 lg:grid-cols-2 gap-5 lg:gap-30'>
                  <div className='bg-[#232229] py-10 px-10 leading-9 rounded-2xl  shadow-xl shadow-green-500/40 hover:scale-105 duration-300 ease-in w-120 h-auto'>
                      <h3 className='text-white text-2xl font-semibold text-center border-b-4 w-11/12 mx-auto p-6'>Front-End Site</h3>
                      <div className='grid grid-cols-3 gap-5 pt-10 items-center justify-center text-center'>
                         <div className='flex flex-col justify-center w-20'>
                          <img src={html} alt="" className=' duration-500 hover:-translate-y-4' />
                          <h5>Html</h5>
                         </div>

                         <div className='flex flex-col justify-center w-20 '>
                          <img src={css} alt="" className=' duration-500 hover:-translate-y-4' />
                          <h5>css</h5>
                         </div>

                         <div className='flex flex-col justify-center w-20 '>
                          <img src={tailwind} alt="" className=' duration-500 hover:-translate-y-4' />
                          <h5>Tailwind</h5>
                         </div>

                         <div className='flex flex-col justify-center w-20 '>
                          <img src={java} alt="" className=' duration-500 hover:-translate-y-4' />
                          <h5>JavaScript</h5>
                         </div>

                         <div className='flex flex-col justify-center w-20 '>
                          <img src={react1} alt="" className=' duration-500 hover:-translate-y-4'/>
                          <h5>React JS</h5>
                         </div>

                         <div className='flex flex-col justify-center w-20 '>
                          <p><SiNextdotjs className='text-7xl duration-500 hover:-translate-y-4' /></p>
                          <h5>Next Js</h5>
                         </div>
                      </div>
                      
                  
                
                  </div>

                  <div className='bg-[#232229] py-10 px-10 leading-9 rounded-2xl  shadow-xl shadow-green-500/40 hover:scale-105 duration-300 ease-in w-120 h-auto'>
                      <h3 className='text-white text-2xl font-semibold text-center border-b-4 w-11/12 mx-auto p-6'>Tools</h3>
                      <div className='grid grid-cols-3 gap-5 pt-10 items-center justify-center text-center'>
                         <div className='flex flex-col justify-center w-20'>
                          <img src={github} alt="" className=' duration-500 hover:-translate-y-4' />
                          <h5>Github</h5>
                         </div>

                         <div className='flex flex-col justify-center w-20 '>
                          <img src={git} alt="" className=' duration-500 hover:-translate-y-4' />
                          <h5>git</h5>
                         </div>

                         <div className='flex flex-col justify-center w-20 '>
                          <img src={vscode} alt="" className=' duration-500 hover:-translate-y-4' />
                          <h5>VS Code</h5>
                         </div>

                         <div className='flex flex-col justify-center w-20 '>
                          <img src={figma} alt="" className=' duration-500 hover:-translate-y-4' />
                          <h5>Figma</h5>
                         </div>

                         <div className='flex flex-col justify-center w-20 '>
                          <img src={vercel} alt="" className=' duration-500 hover:-translate-y-4'/>
                          <h5>Vercel</h5>
                         </div>

                         <div className='flex flex-col justify-center w-20 '>
                          <img src={netlify} alt="" className=' duration-500 hover:-translate-y-4'/>
                          <h5>Netlify</h5>
                         </div>
                      </div>
                      
                  
                
                  </div> 
                 
         </div>
    </div>
      
    </>
  )
}

export default Skill
