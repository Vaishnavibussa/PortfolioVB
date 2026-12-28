import Sidebar from "../sidebar/Sidebar"
import "./navbar.scss"
const Navbar = () => {
  return (
    <div className="navbar">
      
      <div className="wrapper">
        <Sidebar />
        <a className="brand" href="#Homepage" aria-label="Vaishnavi Bussa, homepage">
          <span>VAISHNAVI BUSSA</span>
          <small>SOFTWARE ENGINEER</small>
        </a>
        <div className="social">
            <a aria-label="LinkedIn profile" href="https://www.linkedin.com/in/vaishnavi-bussa-621a02292/"><img src="/linkedin.png" alt="" /></a>
            <a aria-label="GitHub profile" href="https://github.com/Vaishnavibussa"><img src="/github.png" alt="" /></a>
            <a aria-label="LeetCode profile" href="https://leetcode.com/u/Vaishnavibussa/"><img src="/leetcode.png" alt="" /></a>
            <a
              className="resume-link"
              href="https://drive.google.com/uc?export=download&id=1W2TS6argcMQxdWfJRtyZrjGmn5Ybpej5"
              target="_blank"
              rel="noopener noreferrer"
            >
              Resume
            </a>

            {/* <button id="resume"><a href="">RESUME</a></button> */}
        </div>
      </div>
    </div>
  )
}

export default Navbar
