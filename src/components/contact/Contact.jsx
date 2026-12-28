
import { motion } from "framer-motion";
import "./contact.scss";
import { useRef, useState } from "react";
import emailjs from '@emailjs/browser';
import { FaArrowUp } from "react-icons/fa"; // ⬅️ Make sure to install this via npm

const variants = {
  initial: {
    y: 500,
    opacity: 0,
  },
  animate: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.5,
      staggerChildren: 0.1,
    },
  },
};

const Contact = () => {
  const formRef = useRef();
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm('service_ectas5r', 'template_3g35ams', formRef.current, {
        publicKey: '18T4mzdgiy7liVES7',
      })
      .then(
        () => {
          setSuccess(true);
        },
        () => {
          setError(true);
        }
      );
  };

  return (
    <motion.div className="contact" variants={variants} initial="initial" whileInView="animate">
      <div className="textContainer">
        <motion.p className="contactLabel">Get in touch</motion.p>
        <motion.h1>Let&apos;s build something meaningful.</motion.h1>
        <motion.div className="item" variants={variants}>
          <h2>Mail</h2>
          <span>bussavaishnavi366@gmail.com</span>
        </motion.div>
        <motion.div className="item" variants={variants}>
          <h2>Address</h2>
          <span>Hyderabad, Telangana, 500061</span>
        </motion.div>
        <motion.div className="item" variants={variants}>
          <h2>Phone</h2>
          <span>6305660432</span>
        </motion.div>
      </div>

      <div className="formContainer">
        <motion.form
          ref={formRef}
          onSubmit={sendEmail}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
        >
          <div>
            <input type="text" required placeholder="Name" name="name" /><br /><br />
            <input type="email" required placeholder="Email" name="email" /><br /><br />
            <textarea rows={6} required placeholder="Message" name="message" /><br /><br />
            <button type="submit">Send message</button>

            {/* Success/Error Message */}
            {error && <p style={{ color: "red" }}>Something went wrong. Try again.</p>}
            {success && <p style={{ color: "lightgreen" }}>Your message has been sent!</p>}
          </div>
        </motion.form>

        {/* ⬆️ Scroll to Top Button */}
        <motion.button
          type="button"
          className="scrollToTop"
          initial={{ y: 100, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          animate={{
            scale: [1, 1.1, 1],
          }}
          // transition={{
          //   duration: 0.4,
          //   repeat: 2,
          //   ease: "easeInOut",
          // }}
          whileHover={{ scale: 1.2 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <FaArrowUp className="arrowIcon" />
          <span>Back to top</span>
           <br />
        </motion.button>
      </div>
    </motion.div>
  );
};

export default Contact;
