

import { motion } from "framer-motion";
const variants = {
  open: {
    transition: {
      staggerChildren: 0.1,
    },
  },
  closed: {
    transition: {
      staggerChildren: 0.05,
      staggerDirection: -1,
    },
  },
};

const itemVariants = {
  open: {
    y: 0,
    opacity: 1,
  },
  closed: {
    y: 50,
    opacity: 0,
  },
};

const styles = {
  links: {
    position: "absolute",
    width: "100%",
    height: "100%",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "20px",
  },
  link: {
    fontSize: "1.7rem",
    color: "black",
    textDecoration: "none",
  },
};

const Links = ({ open }) => {
  const items = ["Homepage", "About", "Experience", "Portfolio", "Achievements", "Contact"];

  return (
    <motion.div
      style={styles.links}
      variants={variants}
      initial={open ? "open" : "closed"}
      animate={open ? "open" : "closed"}
    >
      {items.map((item) => (
        <motion.a
          key={item}
          href={`#${item}`}
          onClick={() => document.querySelector(".sidebar button")?.click()}
          style={styles.link}
          variants={itemVariants}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          {item}
        </motion.a>
      ))}
    </motion.div>
  );
};

export default Links;
