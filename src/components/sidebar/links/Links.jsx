import { motion } from "framer-motion";

const variants = {
  open: {
    transition: { staggerChildren: 0.08 },
  },
  closed: {
    transition: { staggerChildren: 0.04, staggerDirection: -1 },
  },
};

const itemVariants = {
  open: { y: 0, opacity: 1 },
  closed: { y: 12, opacity: 0 },
};

const Links = ({ open, onNavigate, navigationRef }) => {
  const items = ["Homepage", "About", "Experience", "Portfolio", "Achievements", "Contact"];

  return (
    <motion.nav
      id="primary-navigation"
      ref={navigationRef}
      className="sidebar-nav"
      aria-label="Primary navigation"
      aria-hidden={!open}
      variants={variants}
      initial="closed"
      animate={open ? "open" : "closed"}
    >
      <span className="sidebar-label" aria-hidden="true">Navigate</span>
      {items.map((item) => (
        <motion.a
          key={item}
          className="sidebar-link"
          href={`#${item}`}
          onClick={onNavigate}
          tabIndex={open ? 0 : -1}
          variants={itemVariants}
          whileHover={{ x: 4 }}
          whileTap={{ scale: 0.98 }}
        >
          {item}
        </motion.a>
      ))}
    </motion.nav>
  );
};

export default Links;
