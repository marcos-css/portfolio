import React, { useContext } from "react";
import WorkCard from "../WorkCard";
import { HashLink as Link } from "react-router-hash-link";
import { AppContext } from "../../context/Context";
import CustomButton from "../CustomButton";
import { JobStatus } from "../../data/DataPortfolio";
import { AiFillGithub, AiFillLinkedin, AiFillFilePdf } from "react-icons/ai";
import { SocialLinks } from "../../data/DataPortfolio";
import { GlitterFinal as GlitterEffect } from "../animated-hero-with-web-gl-glitter";

const Home = () => {
  const { generateLetters, AnimateLetters } = useContext(AppContext);

  AnimateLetters();

  return (
    <>
      <GlitterEffect speed={0.75} intensity={5.0} />
      <div className="h-dvh p-8 md:p-4 flex flex-col justify-center items-center">
        <div className="flex justify-center gap-4">
          <div className="w-full md:w-[90%] ">
            <div className="flex items-center gap-4 mb-4 flex-wrap">
              <a
                href={SocialLinks.github}
                target="_blank"
                rel="noreferrer"
                aria-label="Visit Marcos Casas on GitHub"
                className="social-link"
                data-umami-event="Visit GitHub - Home"
              >
                <AiFillGithub size="2rem" color="#fff" />
              </a>
              <a
                href={SocialLinks.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="Visit Marcos Casas on LinkedIn"
                className="social-link"
                data-umami-event="Visit LinkedIn - Home"
              >
                <AiFillLinkedin size="2rem" color="#fff" />
              </a>
                 <a
                href={SocialLinks.cv}
                target="_blank"
                rel="noreferrer"
                aria-label="Download Marcos Casas CV"
                className="social-link flex items-center gap-2 text-white"
                data-umami-event="Download CV - Home"
              >
                <AiFillFilePdf size="2rem" />
                <span className="text-lg">CV</span>
              </a>
            </div>

            <div className="flex gap-4 justify-between items-start flex-wrap">
              
              <h1 className="text-white font-bold text-4xl md:text-7xl mb-2 md:mb-4 w-fit">
                <span className="inline-block" style={{ whiteSpace: "nowrap" }}>
                  {generateLetters("I'm", false)}
                </span>{" "}
                <span className="inline-block" style={{ whiteSpace: "nowrap" }}>
                  {generateLetters("Marcos,", false)}
                </span>
                <br />
                <span className="inline-block" style={{ whiteSpace: "nowrap" }}>
                  {generateLetters("Software", false)}
                </span>{" "}
                <span className="inline-block" style={{ whiteSpace: "nowrap" }}>
                  {generateLetters("Engineer", false)}
                </span>
              </h1>

               <div className="flex gap-4 flex-wrap mb-4 lg:mb-0">
                  <div className="flex flex-col justify-center"><img src={JobStatus.logo} className="h-10 w-10 lg:h-20 lg:w-auto rounded" alt="" /></div>
                  <div className="flex-col flex justify-center">
                    <span className="text-gray-400 text-xs font-medium uppercase tracking-widest hidden lg:block">{JobStatus.employed ? "Currently at" : "Last employed at"}</span>
                    <h1 className="hidden lg:block text-white text-xl md:text-xl font-bold">{JobStatus.company}</h1>
                    <span className="hidden lg:block text-gray-400 text-lg">{JobStatus.role}</span>

                    <span className="block lg:hidden text-gray-400 text-lg">{JobStatus.role} at</span>
                    <h1 className="block lg:hidden text-white text-xl md:text-xl font-bold">{JobStatus.company}</h1>

                  </div>
              </div>
              
            </div>
            <p className="lead text-gray-300 mb-4 text-lg">
              Full-stack developer based in Mexico, focused on frontend engineering and database systems. 
              <br/>
              I build scalable web applications and end-to-end software products from the ground up. 
              <br/>
              Beyond writing code, I value straightforward communication and practical solutions, turning real-world needs into software you can count on.
            </p>
            <div className="flex flex-col md:flex-row gap-3">
              <Link to={"/portfolio/contact"} viewTransition>
                <CustomButton text={"Contact me"} />
              </Link>
              <Link to={"/portfolio/projects"} viewTransition>
                <CustomButton
                  secondary
                  text={"My Work"}
                  className="md:!hidden"
                />
              </Link>
            </div>
           
          
          </div>
         
        </div>
      </div>
    </>
  );
};

export default Home;
