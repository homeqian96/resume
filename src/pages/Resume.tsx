import { useState, useEffect, useRef } from 'react';
import { motion, useAnimation, useInView } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

interface ResumeProps {
  onGoHome: () => void;
}

// 技能数据
const skills = [
  { name: "JavaScript", level: 5 },
  { name: "TypeScript", level: 4 },
  { name: "React", level: 4 },
  { name: "Vue", level: 3 },
  { name: "HTML5", level: 5 },
  { name: "CSS3", level: 5 },
  { name: "Sass", level: 4 },
  { name: "ECharts", level: 3 },
  { name: "Git", level: 5 },
  { name: "Figma", level: 3 },
];

// 工作经历数据
const workExperiences = [
  {
    id: 1,
    company: "字节跳动",
    position: "前端开发工程师",
    period: "2022.07 - 至今",
    description: [
      "负责公司内部数据可视化平台的前端开发与维护，使用React和ECharts。",
      "通过代码重构和性能优化，将关键页面的加载速度提升了30%。",
      "与产品经理和设计师紧密合作，快速迭代了超过10个版本的功能。"
    ],
    logo: "BJ"
  },
  {
    id: 2,
    company: "腾讯科技",
    position: "前端开发实习生",
    period: "2021.07 - 2021.12",
    description: [
      "协助开发微信小程序“城市服务”模块，主要负责UI组件的编写和API对接。",
      "参与了代码审查（Code Review），学习并遵循了团队的编码规范。"
    ],
    logo: "TX"
  }
];

// 教育背景数据
const education = [
  {
    school: "上海交通大学",
    major: "计算机科学与技术",
    degree: "本科",
    period: "2018.09 - 2022.06"
  }
];

// 个人项目数据
const projects = [
  {
    id: 1,
    name: "个人博客系统",
    description: "一个基于Vue.js和Nuxt.js构建的静态博客网站，实现了文章发布、标签分类、Markdown实时渲染和响应式布局。通过这个项目，我深入学习了服务端渲染（SSR）和SEO优化技术。",
    technologies: ["Vue.js", "Nuxt.js", "Markdown", "SSR", "SEO"],
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Blog%20website%20screenshot%20with%20dark%20theme&sign=f262fd696f2ab2a4ad83262dd5c1d407"
  }
];

// 兴趣爱好数据
const interests = [
  { name: "摄影", icon: "fa-camera" },
  { name: "篮球", icon: "fa-basketball" },
  { name: "阅读科幻小说", icon: "fa-book" }
];

export default function Resume({ onGoHome }: ResumeProps) {
  const navigate = useNavigate();
  const [expandedExperience, setExpandedExperience] = useState<number | null>(1);
  const [activeSection, setActiveSection] = useState("about");
  
  const sectionRefs = {
    about: useRef<HTMLDivElement>(null),
    skills: useRef<HTMLDivElement>(null),
    education: useRef<HTMLDivElement>(null),
    experience: useRef<HTMLDivElement>(null),
    projects: useRef<HTMLDivElement>(null),
    interests: useRef<HTMLDivElement>(null)
  };
  
  // 处理导航点击，平滑滚动到对应区域
  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const ref = sectionRefs[sectionId as keyof typeof sectionRefs];
    if (ref.current) {
      window.scrollTo({
        top: ref.current.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  };
  
  // 监听滚动，更新当前激活的导航项
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100;
      
      for (const [id, ref] of Object.entries(sectionRefs)) {
        if (ref.current) {
          const offsetTop = ref.current.offsetTop;
          const offsetBottom = offsetTop + ref.current.offsetHeight;
          
          if (scrollPosition >= offsetTop && scrollPosition < offsetBottom) {
            setActiveSection(id);
            break;
          }
        }
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  return (
    <div className="relative min-h-screen z-10 pt-20 pb-16 px-4 md:px-8 lg:px-16">
      {/* 顶部导航栏 */}
      <header className="fixed top-0 left-0 right-0 bg-black/60 backdrop-blur-md z-50 border-b border-gray-700/50">
        <div className="container mx-auto px-4 py-4 flex flex-col md:flex-row justify-between items-center">
          <div className="text-center md:text-left mb-4 md:mb-0">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-100">王明</h1>
            <p className="text-gray-300">前端开发工程师</p>
          </div>
          
          <nav className="w-full md:w-auto">
            <ul className="flex flex-wrap justify-center gap-x-2 md:gap-x-6 gap-y-2 text-sm md:text-base">
              {["about", "skills", "education", "experience", "projects", "interests"].map((item) => (
                <li key={item}>
                  <button
                    onClick={() => scrollToSection(item)}
                    className={`px-3 py-1 rounded-full transition-all duration-300 ${
                      activeSection === item
                        ? 'bg-blue-600/30 text-blue-300 border border-blue-500/50'
                        : 'text-gray-400 hover:text-gray-100'
                    }`}
                  >
                    {item === "about" && "个人简介"}
                    {item === "skills" && "技能栈"}
                    {item === "education" && "教育背景"}
                    {item === "experience" && "工作经历"}
                    {item === "projects" && "个人项目"}
                    {item === "interests" && "兴趣爱好"}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
          
          <div className="mt-4 md:mt-0 flex gap-4 text-gray-300">
            <a href="tel:123456789" className="hover:text-white transition-colors">
              <i className="fa-solid fa-phone"></i>
            </a>
            <a href="mailto:example@mail.com" className="hover:text-white transition-colors">
              <i className="fa-solid fa-envelope"></i>
            </a>
            <a href="#" className="hover:text-white transition-colors">
              <i className="fa-brands fa-github"></i>
            </a>
          </div>
        </div>
      </header>
      
      {/* 主要内容区域 - 双栏布局 */}
      <div className="container mx-auto mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* 左侧栏 */}
          <div className="lg:col-span-1 space-y-8">
            {/* 个人简介 */}
            <section 
              ref={sectionRefs.about}
              className="bg-gray-900/70 backdrop-blur-sm rounded-2xl p-6 border border-gray-800 shadow-lg hover:shadow-blue-900/20 transition-all duration-500"
            >
              <h2 className="text-2xl font-bold text-gray-100 mb-4 flex items-center">
                <i className="fa-solid fa-user-circle mr-3 text-blue-400"></i>个人简介
              </h2>
              <div className="border-t border-gray-800 pt-4">
                <p className="text-gray-300 leading-relaxed">
                  我是一名对技术充满热情的初级前端开发工程师，拥有两年的Web开发经验，专注于使用React和Vue构建用户友好的交互式界面。我热衷于将设计师的创意精准地转化为高性能的网页应用，并不断学习前沿技术以提升自己。我是一个积极主动的问题解决者，期待能加入一个富有挑战和创造力的团队。
                </p>
              </div>
            </section>
            
            {/* 技能栈 */}
            <section 
              ref={sectionRefs.skills}
              className="bg-gray-900/70 backdrop-blur-sm rounded-2xl p-6 border border-gray-800 shadow-lg hover:shadow-blue-900/20 transition-all duration-500"
            >
              <h2 className="text-2xl font-bold text-gray-100 mb-4 flex items-center">
                <i className="fa-solid fa-code mr-3 text-blue-400"></i>技能栈
              </h2>
              <div className="border-t border-gray-800 pt-4 space-y-4">
                {skills.map((skill, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-300">{skill.name}</span>
                      <span className="text-sm text-gray-400">{skill.level}星</span>
                    </div>
                    <div className="w-full bg-gray-800 rounded-full h-2.5">
                      <div 
                        className="bg-gradient-to-r from-blue-500 to-purple-600 h-2.5 rounded-full"
                        style={{ width: `${skill.level * 20}%` }}
                      ></div>
                    </div>
                    <div className="flex justify-between text-xs text-gray-500">
                      {[...Array(5)].map((_, i) => (
                        <i 
                          key={i} 
                          className={`fa-solid fa-star ${i < skill.level ? 'text-yellow-400' : 'text-gray-700'}`}
                        ></i>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
            
            {/* 兴趣爱好 */}
            <section 
              ref={sectionRefs.interests}
              className="bg-gray-900/70 backdrop-blur-sm rounded-2xl p-6 border border-gray-800 shadow-lg hover:shadow-blue-900/20 transition-all duration-500"
            >
              <h2 className="text-2xl font-bold text-gray-100 mb-4 flex items-center">
                <i className="fa-solid fa-heart mr-3 text-blue-400"></i>兴趣爱好
              </h2>
              <div className="border-t border-gray-800 pt-4 grid grid-cols-2 gap-4">
                {interests.map((interest, index) => (
                  <div 
                    key={index}
                    className="flex items-center space-x-3 p-3 bg-gray-800/50 rounded-xl hover:bg-gray-800 transition-colors duration-300"
                  >
                    <div className="w-10 h-10 rounded-full bg-blue-900/30 flex items-center justify-center text-blue-400">
                      <i className={`fa-solid ${interest.icon}`}></i>
                    </div>
                    <span className="text-gray-300">{interest.name}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>
          
          {/* 右侧栏 */}
          <div className="lg:col-span-2 space-y-8">
            {/* 教育背景 */}
            <section 
              ref={sectionRefs.education}
              className="bg-gray-900/70 backdrop-blur-sm rounded-2xl p-6 border border-gray-800 shadow-lg hover:shadow-blue-900/20 transition-all duration-500"
            >
              <h2 className="text-2xl font-bold text-gray-100 mb-6 flex items-center">
                <i className="fa-solid fa-graduation-cap mr-3 text-blue-400"></i>教育背景
              </h2>
              <div className="space-y-6">
                {education.map((edu, index) => (
                  <div key={index} className="relative pl-8 pb-6 border-l-2 border-blue-500/30 last:border-l-0 last:pb-0">
                    <div className="absolute left-[-10px] top-0 w-5 h-5 rounded-full bg-blue-500 border-2 border-gray-900"></div>
                    <h3 className="text-xl font-semibold text-gray-100">{edu.school}</h3>
                    <p className="text-blue-300 mb-2">{edu.major} ({edu.degree})</p>
                    <p className="text-gray-400 text-sm">{edu.period}</p>
                  </div>
                ))}
              </div>
            </section>
            
            {/* 工作经历 */}
            <section 
              ref={sectionRefs.experience}
              className="bg-gray-900/70 backdrop-blur-sm rounded-2xl p-6 border border-gray-800 shadow-lg hover:shadow-blue-900/20 transition-all duration-500"
            >
              <h2 className="text-2xl font-bold text-gray-100 mb-6 flex items-center">
                <i className="fa-solid fa-briefcase mr-3 text-blue-400"></i>工作经历
              </h2>
              <div className="space-y-8">
                {workExperiences.map((exp) => (
                  <div 
                    key={exp.id}
                    className="relative pl-8 group"
                  >
                    <div className="absolute left-[-10px] top-0 w-5 h-5 rounded-full bg-blue-500 border-2 border-gray-900 group-hover:scale-125 transition-transform duration-300"></div>
                    
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex items-center">
                        <div className="w-12 h-12 rounded-lg bg-blue-900/30 flex items-center justify-center text-xl font-bold text-blue-300 mr-4">
                          {exp.logo}
                        </div>
                        <div>
                          <h3 className="text-xl font-semibold text-gray-100">{exp.company}</h3>
                          <p className="text-blue-300">{exp.position}</p>
                        </div>
                      </div>
                      <span className="text-gray-400 text-sm whitespace-nowrap">{exp.period}</span>
                    </div>
                    
                    <button
                      onClick={() => setExpandedExperience(expandedExperience === exp.id ? null : exp.id)}
                      className="flex items-center text-gray-400 hover:text-blue-300 mb-3"
                    >
                      <span>查看详情</span>
                      <i className={`fa-solid fa-chevron-${expandedExperience === exp.id ? 'up' : 'down'} ml-2 transition-transform duration-300`}></i>
                    </button>
                    
                    {expandedExperience === exp.id && (
                      <ul className="text-gray-300 space-y-2 pl-5 border-l-2 border-gray-800">
                        {exp.description.map((item, i) => (
                          <li key={i} className="flex">
                            <i className="fa-solid fa-circle text-blue-500 text-xs mt-1.5 mr-2"></i>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </section>
            
            {/* 个人项目 */}
            <section 
              ref={sectionRefs.projects}
              className="bg-gray-900/70 backdrop-blur-sm rounded-2xl p-6 border border-gray-800 shadow-lg hover:shadow-blue-900/20 transition-all duration-500"
            >
              <h2 className="text-2xl font-bold text-gray-100 mb-6 flex items-center">
                <i className="fa-solid fa-project-diagram mr-3 text-blue-400"></i>个人项目
              </h2>
              <div className="space-y-8">
                {projects.map((project) => (
                  <div key={project.id} className="bg-gray-800/50 rounded-xl overflow-hidden hover:bg-gray-800/70 transition-colors duration-300">
                    <div className="relative h-48 overflow-hidden">
                      <img 
                        src={project.imageUrl} 
                        alt={project.name}
                        className="w-full h-full object-cover filter brightness-75 hover:brightness-100 transition-all duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent"></div>
                      <h3 className="absolute bottom-4 left-4 text-2xl font-bold text-white">{project.name}</h3>
                    </div>
                    
                    <div className="p-5">
                      <p className="text-gray-300 mb-4">{project.description}</p>
                      
                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.technologies.map((tech, i) => (
                          <span 
                            key={i}
                            className="px-3 py-1 bg-blue-900/30 text-blue-300 text-sm rounded-full border border-blue-800/50"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      
                      <a href="#" className="inline-flex items-center text-blue-400 hover:text-blue-300">
                        <span>查看项目</span>
                        <i className="fa-solid fa-external-link ml-2"></i>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
      
      {/* 返回首页按钮 */}
      <div className="fixed bottom-6 left-6">
        <button
          onClick={() => {
            onGoHome();
            navigate('/');
          }}
          className="w-12 h-12 rounded-full bg-black/60 backdrop-blur-sm border border-gray-700 flex items-center justify-center text-gray-300 hover:text-white hover:bg-blue-900/40 transition-all duration-300 shadow-lg"
        >
          <i className="fa-solid fa-home"></i>
        </button>
      </div>
    </div>
  );
}