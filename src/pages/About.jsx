import React from "react";
import { motion } from "framer-motion";
import LocationOnIcon from '@mui/icons-material/LocationOn';
import PersonIcon from '@mui/icons-material/Person';
import SportsSoccerIcon from '@mui/icons-material/SportsSoccer';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import myImage from '../assets/Lydia.jpg';

function About() {

  const boxes = [
    {
      title: "My Story",
      text: `Hello! I'm Lydia, a passionate full-stack developer with over 2 years of experience creating digital solutions that make a difference. My journey began with a curiosity about how websites work, which led me to dive deep into the world of programming.

     I specialize in modern web technologies including React, Node.js, and cloud platforms. I love turning complex problems into simple, beautiful, and intuitive solutions. When I'm not coding, you can find me exploring new technologies, contributing to open-source projects, or sharing knowledge with the developer community.

     I believe in continuous learning and staying up to date with the latest industry trends. My goal is to create impactful digital experiences that not only meet business objectives but also delight users.`,
      icon: <PersonIcon fontSize="large" />,
    },
    {
      title: "Interests & Hobbies",
      text: `Football, Poetry, Spiritual activities, I enjoy watching fantasy movies and more.`,
      icon: <SportsSoccerIcon fontSize="large" />,
    },
    {
      title: "My Educational Background",
      text: `Currently I am a 4th year Software Engineering student.`,
      icon: <MenuBookIcon fontSize="large" />,
    },
  ];

  return (
    <div className="bg-black min-h-screen flex flex-col items-center justify-center text-white p-8">
      <motion.div
        className="rounded-2xl p-8 w-4/5 max-w-4xl flex flex-col items-center"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.35 } },
        }}
      >
        <motion.h2
          className="text-3xl mb-8 text-amber-400 font-bold"
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0 },
          }}
        >
          About Me
        </motion.h2>

   
        <motion.div
          className="bg-black w-full max-w-md rounded-2xl p-6 mb-6 text-center text-white [box-shadow:0_4px_20px_0_rgba(251,191,36,0.6)] border border-amber-500 flex flex-col items-center"
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0 },
          }}
        >
          <img
            src={myImage}
            alt="Lydia Kebede"
            className="w-28 h-28 rounded-full mx-auto mb-4 object-cover"
          />
          <h3 className="text-amber-500 font-bold text-2xl mb-2">Lydia Kebede</h3>
          <p className="text-white text-opacity-70 mb-3 font-semibold">
            Full Stack Web Developer
          </p>
          <div className="flex items-center justify-center space-x-2 text-amber-400">
            <LocationOnIcon />
            <span>Addis Ababa, Ethiopia</span>
          </div>
        </motion.div>

        {boxes.map(({ title, text, icon }, index) => (
          <motion.div
            key={index}
            className="bg-black w-full max-w-md rounded-2xl p-6 mb-6 text-white [box-shadow:0_4px_20px_0_rgba(251,191,36,0.6)] border border-amber-500"
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
          >
            <div className="flex items-center mb-4 space-x-2 text-amber-500 font-bold text-xl">
              {icon}
              <span>{title}</span>
            </div>

            <p className="whitespace-pre-line leading-relaxed text-justify font-semibold text-white text-opacity-80">
              {text}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

export default About;
