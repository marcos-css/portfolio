import React from 'react'
import { DataExperience } from '../../data/DataPortfolio'
import {GlitterFinal as GlitterEffect} from '../animated-hero-with-web-gl-glitter'
import { useContext } from "react";
import { AppContext } from "../../context/Context";

const Experience = () => {
  const { generateLetters, AnimateLetters } = useContext(AppContext);
  AnimateLetters();
  return (
    <>
    <GlitterEffect speed={0.75} intensity={5.0} />
    <div className="experience-container">
      {DataExperience.map((experience, index) => (
        <section id={experience.title}
          className="flex flex-col justify-center items-center p-8 md:p-4 relative "
          key={index}>
            <div class="container container-projects p-3 flex flex-col items-start gap-3">
            <img
              src={experience.logo}
              className="w-auto h-auto max-h-[100px] max-w-full object-contain"
              alt={experience.title}
            />
          <h3 class="text-white font-bold text-4xl md:text-6xl project-title">{generateLetters(experience.title)}</h3>
            <span className="text-gray-400 text-sm md:text-base font-medium uppercase tracking-widest">{experience.date}</span>
          <p className="text-white text-xl">{experience.description}</p>
          <ul className="flex flex-wrap gap-2 text-gray-400 text-sm font-medium uppercase tracking-widest">
            {experience.chips.map((chip, i) => (
              <li key={i} className="px-3 py-1 border transition-all duration-300 bg-[#08fdd8]/10 border-[#08fdd8]/50 text-[#08fdd8] hover:bg-[#08fdd8]/20">
                {chip}
              </li>
            ))}
          </ul>
            </div>
        </section>
      ))}
    </div>
      </>
  )
}

export default Experience