import "./portfolio.scss";
import crop from "./Cropcart.jpeg";
import leaf from "./Leafdisease.png";
import AAC from "./AAC.jpg";

const items = [
  {
    id: 1,
    title: "MindfulScroll",
    imageAlt: "MindfulScroll digital-wellbeing project preview",
    visual: {
      theme: "mindful",
      kicker: "DIGITAL WELLBEING",
      headline: "Make screen time more intentional.",
      metric: "95%",
      caption: "negative content flagged",
    },
    tech: "React, Node.js, Express, Firebase, Python, sentiment analysis",
    desc: "Created a mindful browsing tool that identifies negative content and promotes healthier habits with positive recommendations, screen-time controls, sleep tracking, and gamification.",
    github: "https://github.com/Vaishnavibussa/DESIGNATHON-2025-Trishul-PS3.3",
    live: "https://designathon-2025-trishul-ps-3-3.vercel.app/",
  },
  {
    id: 2,
    title: "OncoVision AI",
    imageAlt: "OncoVision AI multi-cancer detection project preview",
    visual: {
      theme: "oncology",
      kicker: "MEDICAL IMAGING · CNN",
      headline: "AI-assisted multi-cancer classification.",
      metric: "20K+",
      caption: "MRI scans processed",
    },
    tech: "Python, TensorFlow, Keras, CNN, scikit-learn",
    desc: "Developed a lung, bone, brain, and eye cancer classification workflow using 20,000+ MRI scans, with balanced training, augmentation, and automated model evaluation.",
  },
  {
    id: 3,
    title: "CropCartel",
    image: crop,
    imageAlt: "CropCartel agricultural marketplace landing page",
    tech: "PHP, Python, Flask, Gemini, scikit-learn, MySQL",
    desc: "Built a direct-to-consumer agricultural marketplace with ML-based crop-yield prediction and real-time plant-health detection, achieving 85%+ accuracy.",
    github: "https://github.com/Vaishnavibussa/CropCartel",
    live: "https://www.youtube.com/watch?v=PTUJ1ahr2yM",
  },
  {
    id: 4,
    title: "Driver Drowsiness Detection",
    imageAlt: "Real-time driver drowsiness detection project preview",
    visual: {
      theme: "drowsiness",
      kicker: "REAL-TIME COMPUTER VISION",
      headline: "Detect fatigue. Alert in time.",
      metric: "90%+",
      caption: "accuracy on live webcam input",
    },
    tech: "Python, TensorFlow, Keras, OpenCV, CNN",
    desc: "Built a live fatigue-detection system using facial landmarks and eye-aspect-ratio analysis, with audio-visual alerts when drowsiness is detected.",
    github: "https://github.com/Vaishnavibussa/DriverDrowsinessDetection",
    live: "https://driverdrowsinessdetection-nxg1.onrender.com/",
  },
  {
    id: 5,
    title: "Leaf Disease Prediction",
    image: leaf,
    imageAlt: "Leaf disease prediction interface with a diseased plant leaf",
    tech: "Python, TensorFlow, Keras, CNN, computer vision",
    desc: "Developed a CNN-based image classifier that identifies crop leaf diseases from plant images to support faster, early-stage detection.",
    github: "https://github.com/Vaishnavibussa/LeafDiseasePrediction",
  },
  {
    id: 6,
    title: "AAC Learning Hub",
    image: AAC,
    imageAlt: "AAC Learning Hub mentor and mentee sign-in interface",
    tech: "React, Node.js, Express, MySQL",
    desc: "Created a mentor–mentee learning platform for classes and assignments, supporting more collaborative learning across the AAC community.",
    github: "https://github.com/Vaishnavibussa/AAC_LMS",
    live: "https://www.figma.com/design/f8TJUK8x7lXN4mHv2UK9qW/Mentee-Mentor-Interface?node-id=0-1&t=oSX3I1Xe0UJF9lzM-1",
  },
];

const ProjectVisual = ({ item }) => (
  <div
    className={`projectVisual projectVisual--${item.visual.theme}`}
    role="img"
    aria-label={item.imageAlt}
  >
    <span className="visualKicker">{item.visual.kicker}</span>
    <h3>{item.visual.headline}</h3>
    <div className="visualMetric">
      <strong>{item.visual.metric}</strong>
      <span>{item.visual.caption}</span>
    </div>
    <span className="visualOrb" aria-hidden="true" />
  </div>
);

const Single = ({ item }) => (
  <article className="single-item">
    <div className="container">
      <div className="wrapper">
        <div className="imageContainer">
          {item.image ? (
            <img src={item.image} alt={item.imageAlt} loading="lazy" />
          ) : (
            <ProjectVisual item={item} />
          )}
        </div>
        <div className="textContainer">
          <h2>{item.title}</h2>
          <p className="technologies">{item.tech}</p>
          <p>{item.desc}</p>
          {(item.live || item.github) && (
            <div className="projectLinks">
              {item.live && (
                <a
                  className="projectLink projectLink--primary"
                  href={item.live}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Live demo
                </a>
              )}
              {item.github && (
                <a
                  className="projectLink"
                  href={item.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  </article>
);

const Portfolio = () => (
  <div className="portfolio" id="Portfolio">
    <div className="progress">
      <h1>Selected work</h1>
      <p>Projects across applied AI, computer vision, and full-stack product development.</p>
    </div>
    {items.map((item) => <Single item={item} key={item.id} />)}
  </div>
);

export default Portfolio;
