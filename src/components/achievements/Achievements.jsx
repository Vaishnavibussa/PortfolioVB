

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
    short: "Author of DSA Essentials guide.",
    full: "Authored a comprehensive Data Structures and Algorithms book for college students, covering linked lists, trees, sorting, and problem-solving techniques with examples and exercises.",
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
  {
  title: "Beyond Tech",
  icon: "06",
  short: "Achievements in dance and sports at national level.",
  full: (
    <ul>
      <li><strong>National Classical Dancer</strong> – Performed in prestigious cultural festivals and events across India.</li>
      <li><strong>National Softball Player</strong> – Represented state in inter-state and national-level championships.</li>
    </ul>
  ),
},
];

const Achievements = () => {
  const [expandedIndex, setExpandedIndex] = useState(null);

  const toggle = (index) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <section className="achievements-section" id="Achievements">
      <h1 className="title">My Achievements</h1>

      <div className="cards-container">
        {achievementsData.map((item, index) => (
          <div key={index} className="card">
            <div className="card-header">
              <span className="icon" aria-hidden="true">{item.icon}</span>
              <h2>{item.title}</h2>
            </div>
            <p className="short-desc">{item.short}</p>

            {expandedIndex === index && <div className="full-desc">{item.full}</div>}

            <button onClick={() => toggle(index)} className="toggle-btn">
              {expandedIndex === index ? "Show Less ▲" : "More Info ▼"}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Achievements;
