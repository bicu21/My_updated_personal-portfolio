import React from 'react';
import { motion } from 'framer-motion';
import meta from '../assets/meta.png';
import government from '../assets/government.png';
import Elvis from '../assets/Elvi.jpg';

const certifications = [
  {
    id: 1,
    title: 'Introduction to Frontend Development',
    image: meta, 
    issuer: 'Meta',
    date: 'April 6, 2024',
    description: 'Certified in building responsive frontends with React, JavaScript, HTML, and CSS.',
  },
  {
    id: 2,
    title: 'Programming Fundamentals',
    image: government, 
    issuer: 'Udacity',
    date: 'February 1, 2025',
    description: 'Certified in programming fundamentals.',
  },
  {
    id: 3,
    title: 'Manager of AI Workshop',
    image: Elvis, 
    issuer: 'Elvis Melia',
    date: 'September 20, 2025',
    description: 'Certified for the successful completion of a full-day workshop.',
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

export default function CertificationPage() {
  return (
    <div className="bg-black min-h-screen py-10 px-4">
      <motion.div
        className="max-w-5xl mx-auto flex flex-col md:flex-row md:gap-8 gap-6"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {certifications.map((cert) => (
          <motion.div
            key={cert.id}
            variants={cardVariants}
            className="flex-1 bg-black border border-amber-500 rounded-lg shadow-md shadow-amber-500 p-6 flex flex-col items-center"
          >
            <img
              src={cert.image}
              alt={cert.title}
              className="w-28 h-28 object-contain mb-4 rounded shadow-lg border border-amber-500"
            />
            <h3 className="text-xl text-amber-500 font-bold mb-1 text-center">{cert.title}</h3>
            <span className="text-[.95rem] text-white mb-1">{cert.issuer}</span>
            <span className="text-sm text-amber-400 mb-2">{cert.date}</span>
            <p className="text-gray-200 text-center text-sm font-semibold">{cert.description}</p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
