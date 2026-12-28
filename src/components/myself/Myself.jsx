import "./myself.scss"
import { motion } from "framer-motion"
const textVariants={
  initial:{
    x:-500,
    opacity:0,
  },
  animate:{
    x:0,
    opacity:1,
    transition:{
      duration:1,
      staggerChildren:0.1
    }
  },
}

const Myself = () => {
  return (
    <div className="myself">
      <div className="wrapper">
      <motion.div className="textContainer" variants={textVariants}
      initial="initial" animate="animate">
        <motion.div className="availability" variants={textVariants}>
          <span />
          Software Engineer. Innovator. Technical Mentor.
          <br /> 
        </motion.div>
        <motion.p className="tagline" variants={textVariants}>
          Building reliable data systems and intelligent software.
        </motion.p>
        <motion.p className="eyebrow" variants={textVariants}>Software Engineer</motion.p>
        <motion.h1 variants={textVariants}>Vaishnavi Bussa</motion.h1>
        <motion.h2 className="role" variants={textVariants}>Enterprise Platforms <span>&amp;</span> Applied AI</motion.h2>
        <motion.p className="intro" variants={textVariants}>
          I build governed data platforms, resilient APIs, and AI orchestration workflows—from system design through production reliability.
        </motion.p>
        <motion.div  variants={textVariants}  className="buttons">
          <motion.a className="latestworks" href="#Portfolio" variants={textVariants}>View my work</motion.a>
          <motion.a className="ctcme" href="#Contact" variants={textVariants}>Let&apos;s connect</motion.a>
        </motion.div>
        <motion.a
          id="resume"
          href="https://drive.google.com/uc?export=download&id=1W2TS6argcMQxdWfJRtyZrjGmn5Ybpej5"
          target="_blank"
          rel="noopener noreferrer"
          variants={textVariants}
        >
          Download resume <span aria-hidden="true">↗</span>
        </motion.a>
      </motion.div>
      </div>
        <div className="imageContainer">
            <img src="/vaishnavi-portrait.png" alt="Vaishnavi Bussa, Software Engineer" />
        </div>
      
    </div>
  )
}

export default Myself
