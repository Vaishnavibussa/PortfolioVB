

import { useState } from "react";
import "./achievements.scss";

const achievementsData = [
{
  title: "Hackathons & Competitions",
  icon: "01",
  short: "3× hackathon winner and Agentic Engineering recognition.",
  full: (
    <ul>
      <li>Winner — HSBC Hackathon 2025, Vivitsu 2024, and VNR National-Level Hackathon among 539 teams.</li>
      <li>Recognised in the Design &amp; User Experience category at Agentic Engineering Hackathon 2026.</li>
    </ul>
  ),
},
  {
    title: "Certificates",
    icon: "02",
    short: "Cisco, AWS, Google, NPTEL and Spoken Tutorial certifications.",
    full: (
      <ul>
        <li>JCAP: Programming Essentials in JavaScript — Cisco.</li>
        <li>AIML Virtual Intern — Google.</li>
        <li>Database Management Systems and Java — Spoken Tutorial.</li>
        <li>Data Science for Engineers — NPTEL.</li>
        <li>Machine Learning Foundations — AWS Academy.</li>
        <li>CCNA: Introduction to Networks (TCP/IP) — Cisco.</li>
      </ul>
    ),
  },
  {
    title: "DSA Book",
    icon: "03",
    short: "Co-author of a beginner-friendly data structures guide.",
    full: "Co-authored Data Structures Essentials with the Advanced Academic Center as an accessible introduction to core data structures and algorithms.",
  },
  {
    title: "Leadership & Mentorship",
    icon: "04",
    short: "Presidential leadership and technical mentorship at scale.",
    full: (
      <ul>
        <li>President, G-Jeevan Club — led a 50-member team across initiatives advocating animal rights and welfare.</li>
        <li>Senior Mentor &amp; Manager, AAC — mentored 40+ developers, led 6 technical teams, improved project delivery by 90%, and managed 10 teammates across operations for 250+ students.</li>
        <li>Tech Lead Intern, Summer of AI — led AI/ML projects, mentored 20+ peers, and built Python, LLM, optimisation, and ML pipeline solutions.</li>
      </ul>
    ),
  },
  {
    title: "Open Source & Contributions",
    icon: "05",
    short: "Contributor at GSSoC & dev communities.",
    full: "Actively contribute to open-source projects with a focus on educational tools and developer communities. Recognized contributor at GSSoC and other initiatives.",
},
];

const Achievements = () => {
  const [expandedIndex, setExpandedIndex] = useState(null);

  const toggle = (index) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <section className="achievements-section">
      <h1 className="title">My Achievements</h1>

      <div className="cards-container">
        {achievementsData.map((item, index) => (
          <div key={item.title} className="card">
            <div className="card-header">
              <span className="icon" aria-hidden="true">{item.icon}</span>
              <h2>{item.title}</h2>
            </div>
            <p className="short-desc">{item.short}</p>

            <div
              className="full-desc"
              id={`achievement-details-${index}`}
              hidden={expandedIndex !== index}
            >
              {item.full}
            </div>

            <button
              type="button"
              onClick={() => toggle(index)}
              className="toggle-btn"
              aria-expanded={expandedIndex === index}
              aria-controls={`achievement-details-${index}`}
            >
              {expandedIndex === index ? "Show Less ▲" : "More Info ▼"}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Achievements;
