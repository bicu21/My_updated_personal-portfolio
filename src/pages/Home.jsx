import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

const bounceInVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.8 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 260,
      damping: 20,
    },
  },
};

export default function Home() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <motion.section
      className="bg-black min-h-screen flex flex-col justify-center items-center p-6 space-y-12"
      variants={containerVariants}
      initial="hidden"
      animate={isVisible ? "visible" : "hidden"}
    >
      <motion.div
        className="w-full max-w-xl flex flex-col items-start space-y-6"
        variants={containerVariants}
      >
        <motion.div variants={itemVariants} className="w-full">
          <button className="bg-black border-2 border-amber-500 text-white font-semibold px-4 py-1 rounded-4xl">
            Hello
          </button>
        </motion.div>

        <motion.h1
          variants={itemVariants}
          className="text-4xl font-extrabold"
          style={{ lineHeight: 1.2 }}
        >
          <span className="text-white">I&#39;m </span>
          <span className="text-amber-500">Lydia Kebede Mare.</span>
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="text-white text-opacity-70 text-lg max-w-xl leading-relaxed font-semibold "
        >
          Passionate about crafting seamless digital experiences that merge
          creativity with technology. Let's build innovative web solutions
          together.
        </motion.p>
      </motion.div>

     
      <motion.a
        href="https://drive.google.com/file/d/1UgP4uDL2RewX4IABBciehRfSK2gdsrr8/view?usp=sharing"
        target="_blank"
        rel="noopener noreferrer"
        variants={bounceInVariants}
        initial="hidden"
        animate={isVisible ? "visible" : "hidden"}
        whileHover={{ scale: 1.05 }}
        className="bg-black border-2 border-amber-500 text-white hover:text-amber-500 font-semibold px-6 py-3 rounded-md transition"
      >
        Download CV
      </motion.a>
    </motion.section>
  );
}
