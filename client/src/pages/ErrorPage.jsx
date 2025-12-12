import React from "react";
import { Link } from "react-router";
import Lottie from "lottie-react";
import errorAnimation from "../assets/error-animation.json";
import { motion } from "framer-motion";

const ErrorPage = () => {
  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      className="relative min-h-screen flex flex-col items-center justify-center px-6 
      bg-gradient-to-br from-[#F4F1EA] to-[#E9E5D9]"
      initial="hidden"
      animate="visible"
      transition={{ staggerChildren: 0.2 }}
    >
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-[#cfc7b680] blur-xl"
          style={{
            width: Math.random() * 40 + 20,
            height: Math.random() * 40 + 20,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, Math.random() * 80 - 40],
            x: [0, Math.random() * 80 - 40],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: Math.random() * 10 + 10,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Glass Card */}
      <motion.div
        className="backdrop-blur-xl bg-white/40 border border-white/30 shadow-xl 
        p-10 rounded-3xl max-w-xl w-full text-center relative z-10"
        variants={fadeInUp}
      >
        <motion.div variants={fadeInUp}>
          <Lottie
            animationData={errorAnimation}
            loop
            className="w-full max-w-xs mx-auto"
          />
        </motion.div>

        <motion.h1
          className="text-3xl font-semibold text-[#3c3a34] mt-4"
          variants={fadeInUp}
        >
          Page Not Found
        </motion.h1>

        <motion.p
          className="text-[#5d5a55] mt-3 leading-relaxed max-w-md mx-auto"
          variants={fadeInUp}
        >
          Looks like the page you're trying to reach doesn't exist or may have
          been moved. No worries — let's get you back on track.
        </motion.p>

        <motion.div className="mt-8" variants={fadeInUp}>
          <Link to="/">
            <motion.button
              className="px-8 py-3 rounded-full text-white font-semibold 
              bg-gradient-to-r from-[#3E4E36] to-[#5E6B51] shadow-md"
              whileHover={{
                scale: 1.05,
                boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
              }}
              whileTap={{ scale: 0.95 }}
            >
              Go Back Home
            </motion.button>
          </Link>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default ErrorPage;
