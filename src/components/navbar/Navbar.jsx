import Sidebar from "../sidebar/Sidebar"
import "./navbar.scss"
const Navbar = () => {
  return (
    <div className="navbar">
      
      <div className="wrapper">
        <Sidebar />
        <a className="brand" href="#Homepage">VB<span>.</span></a>
        <div className="social">
            <a href="https://www.linkedin.com/in/vaishnavi-bussa-621a02292/"><img src="/linkedin.png" alt="" /></a>
            <a href="https://github.com/Vaishnavibussa"><img src="/github.png" alt="" /></a>
            <a href="https://leetcode.com/u/Vaishnavibussa/"><img src="/leetcode.png" alt="" /></a>
            <a
              className="resume-link"
              href="https://drive.google.com/file/d/1W2TS6argcMQxdWfJRtyZrjGmn5Ybpej5/view?usp=drive_link"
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
