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
  scrollButton:{
    opacity:0,
    y:10,
    transition:{
      duration:2,
      repeat:Infinity
    }
  }
}

const Myself = () => {
  return (
    <div className="myself">
      <div className="wrapper">
      <motion.div className="textContainer" variants={textVariants}
      initial="initial" animate="animate">
        <motion.div className="availability" variants={textVariants}>
          <span />
          Trainee Software Engineer at HSBC
        </motion.div>
        <motion.p className="eyebrow" variants={textVariants}>Software Engineer</motion.p>
        <motion.h1 variants={textVariants}>Vaishnavi Bussa</motion.h1>
        <motion.h2 className="role" variants={textVariants}>Enterprise Systems <span>&amp;</span> AI Engineering</motion.h2>
        <motion.p className="intro" variants={textVariants}>
          I design and deliver scalable backend systems, resilient integrations, and AI-powered products focused on measurable business impact.
        </motion.p>
        <motion.div  variants={textVariants}  className="buttons">
          <motion.a className="latestworks" href="#Portfolio" variants={textVariants}>View my work</motion.a>
          <motion.a className="ctcme" href="#Contact" variants={textVariants}>Let&apos;s connect</motion.a>
        </motion.div>
        <motion.a
          id="resume"
          href="https://drive.google.com/file/d/1W2TS6argcMQxdWfJRtyZrjGmn5Ybpej5/view?usp=drive_link"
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
