import React from "react";
import Typewriter from "typewriter-effect";
import Tilt from 'react-parallax-tilt';
import img from '../assets/1762852441164.jpg';

const HeroSection = () => {
  return (
    <section id="about" className="w-11/12 mx-auto flex flex-col-reverse md:flex-row gap-10 items-center">
      <div className="max-w-4xl w-full text-center md:text-left pt-1 lg:pt-10 ">
        {/* Greeting */}
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold text-white mb-2 leading-tight">
          Hi, I am
        </h1>

        {/* Name */}
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-green-500 mb-4 leading-tight">
          Shaoyn Hassan
        </h2>

        {/* Typing Effect - Corrected Version */}
        <div className="text-xl sm:text-2xl md:text-3xl font-semibold mb-4 text-white leading-tight min-h-[60px]">
          <Typewriter
            options={{
              strings: [
                "Frontend Developer",
                "React Enthusiast", 
                "UI Focused Engineer",
                "Lifelong Learner",
              ],
              autoStart: true,
              loop: true,
              delay: 75,
              deleteSpeed: 50,
              pauseFor: 1500,
            }}
          />
        </div>

        {/* Optional Description */}
        <p className="text-white text-base sm:text-xl md:text-2xl mt-4 leading-relaxed">
          I create responsive and user-friendly web applications with modern
          technologies. Passionate about clean UI, efficient code, and
          continuous learning.
        </p>
        
        <a 
          href="https://drive.google.com/file/d/1v0nWtxJbwIN_IIKvIVN1Gev9LJjL7zSg/view?usp=drive_link" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="inline-block pt-1 hover:text-green-600 items-center px-8 rounded-full mt-5 text-xl font-bold transition duration-300 transform hover:scale-105 btn btn-outline btn-success text-white bg-[rgb(29,28,30)] hover:bg-[#101828]"
        >
          Download CV / Resume
        </a>
      </div>
      
      {/* Right Side */}
      <div className="md:w-1/2 flex justify-center md:justify-end">
        <Tilt 
          className="w-48 h-48 sm:w-64 sm:h-64 md:h-[30rem] md:w-[30rem] border-4 border-purple-700 rounded-full" 
          tiltMaxAngleX={20}
          tiltMaxAngleY={20}
          perspective={1000}
          scale={1.05}
          transitionSpeed={1000}
          gyroscope={true}
        >
          <img 
            className="w-full h-full rounded-full object-cover drop-shadow-[0_10px_20px_rgba(130,69,236,0.5)]" 
            src={img} 
            alt="Shaoyn Hassan" 
          />
        </Tilt>
      </div>
    </section>
  );
};

export default HeroSection;