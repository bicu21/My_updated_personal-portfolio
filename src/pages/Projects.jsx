import React from 'react';
import { motion } from 'framer-motion';

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.6,
    },
  },
};

const projectVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function Projects() {
  const projects = [
    {
      id: 1,
      title: 'Giving credit to the football legend.',
      description: 'The Messi website built with over 10 years of love and support.',
      image: '.',
      category: 'Web Development',
      technologies: ['React', 'Django', 'SQL database'],
      status: 'Completed',
      client: 'CodeAlpha Internship',
      features: [
        'Main features of this website',
        'Product catalog with search and filters',
        'Shopping cart and checkout process',
        'Admin dashboard for inventory management',
        'Order tracking and notifications',
      ],
      liveUrl:
        'https://messi-fhujiiwbx-lydiakebede546-2838s-projects.vercel.app/',
    },
    {
      id: 2,
      title: 'Kyn flow',
      description: 'Project management tool. It is also a simplified version of Trello.',
      image: '',
      category: 'Web Development',
      technologies: ['React', 'Django', 'framer-motion', 'lottie-animations', 'SQL database'],
      status: 'Completed',
      features: ['User authentication and authorization'],
      githubUrl: 'https://github.com/bicu21/CodeAlpha_Project_management_tool',
    },
    {
      id: 3,
      title: 'Lynede Clothing',
      description:
        'A full-stack e-commerce solution with payment integration and admin dashboard.',
      image: '.',
      category: 'Web Development',
      technologies: ['React', 'Django', 'SQL database'],
      status: 'Completed',
      client: 'CodeAlpha Internship',
      features: [
        'User authentication and authorization',
        'Product catalog with search and filters',
        'Shopping cart and checkout process',
        'Admin dashboard for inventory management',
        'Order tracking and notifications',
      ],
      githubUrl: 'https://github.com/bicu21/CodeAlpha_SimpleE-commerceStore',
    },
  ];

  return (
    <div className="bg-black min-h-screen py-8 px-4">
      <motion.div
        className="max-w-7xl mx-auto flex flex-col md:flex-row md:gap-8 gap-6"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {projects.map((project) => (
          <motion.div
            key={project.id}
            variants={projectVariants}
            className="flex-1 bg-black border border-amber-500 rounded-lg shadow-md shadow-amber-500 p-6"
          >
            <h2 className="text-2xl text-amber-500 font-semibold mb-2">{project.title}</h2>
            <p className="text-white mb-4 font-semibold">{project.description}</p>

            <ul className="list-disc list-inside space-y-1 text-white mb-4 font-semibold">
              {project.features.map((feature, idx) => (
                <li key={idx}>{feature}</li>
              ))}
            </ul>

            <div className="flex gap-4 mt-6 font-semibold">
             
              {project.liveUrl && (
                <button
                  onClick={() =>
                    window.open(project.liveUrl, '_blank', 'noopener,noreferrer')
                  }
                  className="px-4 py-2 font-semibold rounded-md border-2 border-amber-500 text-amber-500 hover:bg-amber-500 hover:text-black transition"
                  type="button"
                >
                  Live Demo
                </button>
              )}

              {project.githubUrl && (
                <button
                  onClick={() =>
                    window.open(project.githubUrl, '_blank', 'noopener,noreferrer')
                  }
                  className="px-4 py-2 font-semibold rounded-md bg-gray-800 text-amber-500 hover:bg-gray-900 transition"
                  type="button"
                >
                  GitHub Code
                </button>
              )}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
