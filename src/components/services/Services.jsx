

// import { motion, useInView } from "framer-motion";
// import "./services.scss";
// import { useRef } from "react";

// const variants = {
//   initial: {
//     x: -500,
//     y: 100,
//     opacity: 0,
//   },
//   animate: {
//     x: 0,
//     opacity: 1,
//     y: 0,
//     transition: {
//       duration: 1,
//       staggerChildren: 0.15,
//     },
//   },
// };

// const internships = [
//   {
//     company: "TradeCafe.io",
//     role: "Full Stack Developer",
//     logo: "rsa.jpg", // your small logo path here
//     // certificate: "https://drive.google.com/file/d/your-cert-id/view?usp=sharing",
//     description: [
//       "Building a full-stack web app for real-time roadside assistance using React.js, Node.js, Express, and PostgreSQL.",
//       "Implementing real-time tracking, authentication, and API integrations to enhance user experience.",
//       "Working in a 2-member team under mentorship, handling both frontend and backend development."

//     ],
//   },
//   {
//     company: "Swecha",
//     role: "AI-ML Intern",
//     logo: "https://cdn2.allevents.in/thumbs/thumb65d868664f770.png",
//     // certificate: "https://drive.google.com/file/d/your-cert-id/view?usp=sharing",
//     description: [
//       "Leading AI projects focused on social impact and language models as part of an elite cohort selected at AI Hack Day.",
//       "Mentoring peers and resolving escalations while contributing to real-world applications involving model training and LLMs.",
//       "Working with Python, pipelines, and machine learning workflows to build scalable solutions, with emphasis on Indic language datasets",
//     ],
//   },
//   {
//     company: "Advanced Academic Center-GRIET",
//     role: "Fullstack Mentor",
//     logo: "AAC2.jpeg",
//     description: [
//       "Mentored 40+ junior developers in web development, enhancing their skills and output quality.",
//       "Led 6 teams, increasing project delivery by 90% and code quality by 80%.",
//       "Managing a team of 10 to oversee the club’s database, organize events, and maintain data for over 250 members.",
//     ],
//   },
// ];

// const Services = () => {
//   const ref = useRef();
//   const isInView = useInView(ref, { margin: "-100px" });

//   return (
//     <motion.div
//       className="services"
//       variants={variants}
//       initial="initial"
//       animate="animate"
//       ref={ref}
//       id="Experience"
//     >
//       {/* Internships Section */}
//       <motion.div className="section internships" variants={variants}>
//         <h1>
//           <motion.b whileHover={{ color: "orange" }}>My</motion.b> Internships
//         </h1>

//         <div className="internshipList">
//           {internships.map(({ company, role, logo, description }) => (
//             <motion.div
//               className="internshipCard"
//               key={company}
//               whileHover={{ scale: 1.03, boxShadow: "0 8px 20px rgba(255,140,0,0.6)" }}
//             >
//               <img src={logo} alt={`${company} logo`} className="companyLogo" />
//               <div className="internshipContent">
//                 <h3>
//                   {company} - <span>{role}</span>
//                 </h3>
//                 <ul>
//                   {description.map((point, i) => (
//                     <li key={i}>{point}</li>
//                   ))}
//                 </ul>
                
//               </div>
              
//             </motion.div>
//           ))}
//         </div>
//       </motion.div>

//       {/* 🔶 Skills */}
//       {/* <motion.div className="infoSection skills" variants={variants}>
//         <h2>Skills</h2>
//         <ul className="skillsList">
//           <li>React.js</li>
//           <li>JavaScript</li>
//           <li>Java</li>
//           <li>TensorFlow</li>
//           <li>Node.js</li>
//           <li>PostgreSQL</li>
//           <li>APIs</li>
//           <li>Express</li>
//           <li>Python</li>
//           <li>CNN</li>
         
//         </ul>
//       </motion.div> */}
//     </motion.div>
//   );
// };

// export default Services;

import { motion } from "framer-motion";
import "./services.scss";

const variants = {
  initial: {
    x: -500,
    y: 100,
    opacity: 0,
  },
  animate: {
    x: 0,
    opacity: 1,
    y: 0,
    transition: {
      duration: 1,
      staggerChildren: 0.15,
    },
  },
};

const internships = [
  {
    company: "HSBC Technology India",
    role: "Trainee Software Engineer",
    period: "July 2026 - Present",
    location: "Hyderabad, Telangana",
    logo: "/rsa.jpg",
    description: [
      "Develop enterprise data-ingestion platforms, backend services, REST API integrations, and data-governance workflows.",
      "Delivered the first phase of an application-identity migration, including database schema evolution, metadata synchronization, and backward-compatible integrations.",
      "Strengthened application onboarding with resilient API fallbacks, identity validation, and automated metadata processing.",
      "Improved production reliability through root-cause analysis, regression testing, dependency upgrades, and security remediation.",
    ],
  },
  {
    company: "HSBC Technology India",
    role: "Software Engineer Intern",
    period: "Jan 2026 - June 2026",
    location: "Hyderabad, Telangana",
    logo: "/rsa.jpg",
    description: [
      "Built MCP-based orchestration for an enterprise conversational AI platform, integrating document retrieval, database tools, and REST APIs for intelligent query routing.",
      "Developed a secure, customizable configuration wizard for assistant deployment and data-source integration.",
      "Designed reusable Apache NiFi automation approaches for configuration extraction, parameter mapping, and workflow validation.",
    ],
  },
  {
    company: "tradecafe.io",
    role: "Software Developer Intern",
    period: "Feb 2025 - Sep 2025",
    location: "Remote, Hyderabad",
    logo: "rsa.jpg",
    certificate: "https://drive.google.com/file/d/10uSzv54-hNXrV0NJQpclqHse85SGG-vi/view?usp=sharing",
    description: [
      "Developed a real-time, AI-powered roadside assistance application using React.js, Node.js, Express, REST APIs, and PostgreSQL.",
      "Implemented real-time tracking, secure authentication, and third-party API integrations.",
      "Improved user response efficiency by 50% across the full-stack development lifecycle.",
    ],
  },
];

const Services = () => {
  return (
    <motion.div
      className="services"
      variants={variants}
      initial="initial"
      animate="animate"
      id="Experience"
    >
      <motion.div className="section internships" variants={variants}>
        <div className="sectionHeading">
          <p>Career journey</p>
          <h1>Experience</h1>
        </div>

        <div className="internshipList">
          {internships.map(({ company, role, period, location, description, certificate }, index) => (
            <motion.div
              className="internshipCard"
              key={`${company}-${role}`}
              whileHover={{ y: -4 }}
            >
              <div className="timelineMarker">{String(index + 1).padStart(2, "0")}</div>
              <div className="internshipContent">
                <div className="roleHeader">
                  <div>
                    <p className="company">{company}</p>
                    <h3>{role}</h3>
                  </div>
                  <div className="roleMeta">
                    <span>{period}</span>
                    <span>{location}</span>
                  </div>
                </div>
                <ul>
                  {description.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>
                {certificate && (
                  <a href={certificate} target="_blank" rel="noopener noreferrer" className="certButton">
                    View certificate
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
        <div className="educationSkills">
          <div className="education">
            <p className="miniLabel">Education</p>
            <h2>B.Tech in Information Technology</h2>
            <p>Gokaraju Rangaraju Institute of Engineering &amp; Technology</p>
            <div><span>Nov 2022 - May 2026</span><strong>CGPA 9.24</strong></div>
          </div>
          <div className="skillsPanel">
            <p className="miniLabel">Core toolkit</p>
            <div className="skillsList">
              {["Java", "Python", "JavaScript", "React.js", "Node.js", "Spring Boot", "SQL", "PostgreSQL", "REST APIs", "Apache NiFi", "TensorFlow", "AWS", "Kubernetes", "Docker", "Git"].map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Services;
