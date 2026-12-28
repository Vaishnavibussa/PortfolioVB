import { forwardRef } from "react";
import { motion } from "framer-motion";

const ToggleButton = forwardRef(({ open, setOpen }, ref) => {
  const stroke = open ? "#f0a230" : "#e8e8ef";

  return (
    <button
      ref={ref}
      type="button"
      className="menu-toggle"
      onClick={() => setOpen(!open)}
      aria-label={open ? "Close menu" : "Open menu"}
      aria-expanded={open}
      aria-controls="primary-navigation"
    >
      <svg width="23" height="23" viewBox="0 0 23 23" aria-hidden="true">
        <motion.path
          strokeWidth="2"
          stroke={stroke}
          strokeLinecap="round"
          initial="closed"
          animate={open ? "open" : "closed"}
          variants={{
            closed: { d: "M 2 2.5 L 20 2.5" },
            open: { d: "M 3 16.5 L 17 2.5" },
          }}
          transition={{ duration: 0.3 }}
        />
        <motion.path
          strokeWidth="2"
          stroke={stroke}
          strokeLinecap="round"
          initial="closed"
          animate={open ? "open" : "closed"}
          variants={{
            closed: { d: "M 2 9.423 L 20 9.423", opacity: 1 },
            open: { opacity: 0 },
          }}
          transition={{ duration: 0.3 }}
        />
        <motion.path
          strokeWidth="2"
          stroke={stroke}
          strokeLinecap="round"
          initial="closed"
          animate={open ? "open" : "closed"}
          variants={{
            closed: { d: "M 2 16.346 L 20 16.346" },
            open: { d: "M 3 2.5 L 17 16.346" },
          }}
          transition={{ duration: 0.3 }}
        />
      </svg>
    </button>
  );
});

ToggleButton.displayName = "ToggleButton";

export default ToggleButton;
