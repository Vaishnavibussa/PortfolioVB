import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Links from "./links/Links";
import "./sidebar.scss";
import ToggleButton from "./toggleButton/ToggleButton";

const Sidebar = () => {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef(null);
  const navigationRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;

    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    navigationRef.current?.querySelector("a")?.focus();

    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  const closeSidebar = () => {
    setOpen(false);
    toggleRef.current?.focus();
  };

  const variants = {
    open: {
      width: "320px",
      transition: { type: "tween", duration: 0.3, ease: "easeOut" },
    },
    closed: {
      width: "0px",
      transition: { type: "tween", duration: 0.22, ease: "easeIn" },
    },
  };

  return (
    <motion.div
      className={`sidebar ${open ? "open" : ""}`}
      initial="closed"
      animate={open ? "open" : "closed"}
    >
      <button
        type="button"
        className="sidebar-backdrop"
        aria-label="Close navigation menu"
        aria-hidden={!open}
        tabIndex={open ? 0 : -1}
        onClick={closeSidebar}
      />
      <motion.div className="bg" variants={variants}>
        <Links open={open} onNavigate={closeSidebar} navigationRef={navigationRef} />
      </motion.div>
      <ToggleButton
        ref={toggleRef}
        setOpen={setOpen}
        open={open}
      />
    </motion.div>
  );
};

export default Sidebar;
