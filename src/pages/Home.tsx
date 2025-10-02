import { useEffect, useRef } from 'react';
import { motion, useAnimation, useInView } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

interface HomeProps {
  onEnterResume: () => void;
}

export default function Home({ onEnterResume }: HomeProps) {
  const navigate = useNavigate();
  const controls = useAnimation();
  const textRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(textRef, { once: true });

  useEffect(() => {
    if (isInView) {
      controls.start('visible');
    }
  }, [controls, isInView]);

  const handleEnterResume = () => {
    onEnterResume();
    navigate('/resume');
  };

  const textVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 1.2,
        ease: [0.25, 0.1, 0.25, 1.0]
      }
    }
  };

  const buttonVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 1,
        delay: 0.5,
        ease: [0.25, 0.1, 0.25, 1.0]
      }
    },
    hover: {
      y: -5,
      boxShadow: '0 0 20px rgba(255, 255, 255, 0.5)',
      transition: {
        yoyo: Infinity,
        duration: 1,
      }
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-4 z-10">
      <div className="absolute inset-0 bg-black bg-opacity-60 z-[-1]"></div>
      
      <motion.div
        ref={textRef}
        variants={textVariants}
        initial="hidden"
        animate={controls}
        className="max-w-2xl text-center mb-16"
      >
        <p className="text-[clamp(1.5rem,5vw,2.5rem)] font-light text-gray-100 leading-relaxed">
          我是一名对技术充满热情的初级前端开发工程师，拥有两年的Web开发经验，专注于使用React和Vue构建用户友好的交互式界面。我热衷于将设计师的创意精准地转化为高性能的网页应用，并不断学习前沿技术以提升自己。我是一个积极主动的问题解决者，期待能加入一个富有挑战和创造力的团队。
        </p>
      </motion.div>
      
      <motion.button
        variants={buttonVariants}
        initial="hidden"
        animate="visible"
        whileHover="hover"
        onClick={handleEnterResume}
        className="flex items-center justify-center gap-2 bg-transparent border border-gray-300 text-gray-100 px-6 py-3 rounded-full group cursor-pointer"
      >
        <span>进入简历</span>
        <motion.i 
          className="fa-solid fa-chevron-down"
          animate={{
            y: [0, 5, 0],
            transition: {
              duration: 1.5,
              repeat: Infinity,
              repeatType: "loop"
            }
          }}
        ></motion.i>
      </motion.button>
    </div>
  );
}