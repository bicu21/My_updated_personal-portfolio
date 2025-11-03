import Lottie from 'lottie-react';
import loadingAnimation from '../assets/load-lydia.json'; 
import { motion } from 'framer-motion';  

export default function Loading() {
  return (
    <div className="fixed inset-0 flex flex-col justify-center items-center bg-black z-50">
      <Lottie animationData={loadingAnimation} loop={true} className="w-70 h-70" />

    
      <motion.h1
        className="text-amber-500 mt-4 text-4xl font-semibold font-inter"
        initial={{ opacity: 0, y: 20 }}       
        animate={{ opacity: 1, y: 0 }}    
        transition={{
          duration: 2,                      
          ease: 'easeOut',
          repeat: Infinity,                 
          repeatType: 'reverse',              
          repeatDelay: 1                      
        }}
      >
        Welcome to my portfolio.
      </motion.h1>
    </div>
  );
}
