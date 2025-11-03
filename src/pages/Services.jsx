import React from 'react';
import { motion } from 'framer-motion';
import { FaLaptopCode, FaServer, FaCloud } from 'react-icons/fa';

const services = [
  {
    id: 1,
    icon: <FaLaptopCode size={32} className="text-amber-500" />,
    title: 'Frontend Development',
    description: 'Modern, responsive UIs using React, Next.js, Tailwind, and more.',
  },
  {
    id: 2,
    icon: <FaServer size={32} className="text-amber-500" />,
    title: 'Backend/API Development',
    description: 'RESTful API design, database management, and business logic with Django, Node.js, etc.',
  },
  {
    id: 3,
    icon: <FaCloud size={32} className="text-amber-500" />,
    title: 'DevOps & Cloud',
    description: 'Cloud deployments, CI/CD, monitoring & automation with AWS, Docker, Vercel, and more.',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.5,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { type: 'spring', stiffness: 260, damping: 18 },
  },
};

export default function ServicesPage() {
  return (
    <div className="bg-black min-h-screen py-12 px-4 font-semibold">
      <motion.div
        className="max-w-5xl mx-auto flex flex-wrap gap-6 justify-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {services.map((service, index) => (
          <motion.div
            key={service.id}
            variants={cardVariants}
            className={`bg-black border border-amber-500 rounded-lg shadow-md shadow-amber-500 p-6 flex flex-col items-center
              ${
                index < 2
                  ? 'w-full md:w-[48%]'
                  : 'w-full md:w-[48%] md:mx-auto mt-8 md:mt-12'
              }
            `}
          >
            <div className="mb-3">{service.icon}</div>
            <h3 className="text-xl text-amber-500 font-bold mb-2 text-center">
              {service.title}
            </h3>
            <p className="text-gray-200 text-center text-sm">{service.description}</p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
