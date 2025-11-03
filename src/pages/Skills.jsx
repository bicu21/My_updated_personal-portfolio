import React from 'react';
import { motion } from 'framer-motion';
import { FaReact, FaServer, FaDocker, FaMobileAlt } from 'react-icons/fa';

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.5,
    },
  },
};

const boxVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      type: 'spring',
      stiffness: 300,
      damping: 20,
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

const skillVariants = {
  hidden: { width: 0, opacity: 0 },
  visible: (width) => ({
    width,
    opacity: 1,
    transition: { duration: 1, ease: 'easeOut' },
  }),
};

const skillsData = [
  {
    id: 1,
    title: 'Frontend',
    icon: <FaReact size={28} />,
    skills: [
      { name: 'React', level: '90%' },
      { name: 'HTML', level: '95%' },
      { name: 'CSS', level: '90%' },
      { name: 'JavaScript', level: '85%' },
      { name: 'Tailwind CSS', level: '80%' },
      { name: 'Next.js', level: '75%' },
    ],
  },
  {
    id: 2,
    title: 'Backend',
    icon: <FaServer size={28} />,
    skills: [
      { name: 'Django', level: '85%' },
      { name: 'Node.js', level: '80%' },
      { name: 'Firebase', level: '75%' },
      { name: 'MongoDB', level: '80%' },
      { name: 'SQL', level: '70%' },
    ],
  },
  {
    id: 3,
    title: 'DevOps',
    icon: <FaDocker size={28} />,
    skills: [
      { name: 'AWS', level: '75%' },
      { name: 'Docker', level: '80%' },
      { name: 'Vercel', level: '70%' },
    
    ],
  },
  {
    id: 4,
    title: 'Mobile',
    icon: <FaMobileAlt size={28} />,
    skills: [
     
      { name: 'Flutter', level: '85%' },
      { name: 'Swift', level: '60%' },
      
     
    ],
  },
];

export default function Skills() {
  return (
    <div className="bg-black min-h-screen py-10 px-4">
      <motion.div
        className="max-w-7xl mx-auto flex flex-wrap md:gap-8 gap-6 justify-center font-semibold"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {skillsData.map(({ id, title, icon, skills }) => (
          <motion.div
            key={id}
            variants={boxVariants}
            className="w-full md:w-[48%] bg-black border border-amber-500 rounded-lg shadow-md shadow-amber-500 p-6 flex flex-col"
          >
            <h3 className="text-2xl text-amber-500 font-semibold flex items-center gap-2 mb-6">
              {title} {icon}
            </h3>

            <div className="flex flex-col gap-4">
              {skills.map(({ name, level }, index) => (
                <motion.div
                  key={name}
                  className="flex items-center gap-4"
                  custom={level}
                  variants={skillVariants}
                  initial="hidden"
                  animate="visible"
                  transition={{ delay: index * 0.2 }}
                >
                  <span className="text-white w-28">{name}</span>
                  <div className="relative flex-1 h-4 bg-gray-700 rounded overflow-hidden">
                    <motion.div
                      className="h-4 bg-amber-500 rounded"
                      initial={{ width: 0 }}
                      animate={{ width: level }}
                      transition={{ duration: 1, ease: 'easeOut', delay: index * 0.2 }}
                    />
                  </div>
                  <span className="text-amber-500 w-12 text-right text-sm font-semibold">{level}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
