import { motion } from 'framer-motion';

export default function Background() {
  // 星光宇宙背景图片 - 使用用户提供的资源
  const backgroundImage = "https://lf3-static.bytednsdoc.com/obj/eden-cn/0077eh7fd/pngtree-pure-black-starry-minimalist-dreamy-business-background-picture-image_913719.jpg";
  
  // 创建随机星光闪烁效果的样式
  const starStyle = {
    position: 'absolute',
    borderRadius: '50%',
    backgroundColor: 'white',
    opacity: Math.random() * 0.8 + 0.2,
    boxShadow: '0 0 10px rgba(255, 255, 255, 0.8)',
    width: `${Math.random() * 2 + 0.5}px`,
    height: `${Math.random() * 2 + 0.5}px`,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    animation: `twinkle ${Math.random() * 3 + 2}s infinite alternate`
  };
  
  // 创建50个星光元素
  const stars = Array.from({ length: 50 }, (_, i) => (
    <motion.div 
      key={`star-${i}`}
      style={starStyle}
      animate={{
        opacity: [0.3, 1, 0.3],
        transition: {
          duration: Math.random() * 3 + 2,
          repeat: Infinity,
          repeatType: "reverse"
        }
      }}
    />
  ));

  return (
    <div className="fixed inset-0 z-0 overflow-hidden">
      {/* 背景图片 */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ 
          backgroundImage: `url(${backgroundImage})`,
          filter: 'brightness(0.8)'
        }}
      />
      
      {/* 半透明黑色蒙版 */}
      <div className="absolute inset-0 bg-black bg-opacity-70" />
      
      {/* 星光效果 */}
      <div className="absolute inset-0">
        {stars}
      </div>
      
      {/* 微弱的视差效果覆盖层 */}
      <motion.div 
        className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/40"
        style={{ pointerEvents: 'none' }}
        animate={{
          y: [0, 10, 0],
          transition: {
            duration: 20,
            repeat: Infinity,
            repeatType: "reverse"
          }
        }}
      />
    </div>
  );
}