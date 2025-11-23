import React, {useRef} from 'react';
import {FaBars, FaTimes} from "react-icons/fa";
import { useNavigate } from 'react-router-dom';

import './Navbar.css';

const Navbar = () => {
    const navRef = useRef();
    const navigate = useNavigate();

    const showNavbar = () =>{
        navRef.current.classList.toggle("responsive_nav");
    }

    // Function to reload only the ResumeAnalyser content
    const handleNewPage = () => {
        window.location.reload(); // reloads the home page content
    };

    const goToInterview = () => {
        navigate("/interview"); // Goes to interview page without full reload
    };

    const goToAptitude = () => {
        navigate("/aptitude");
    };


  return (
    <header>
        <h3>IntelliHire</h3>
        <nav ref={navRef}>
            <a href='/#'>Resume Analyzer</a>
            <button className="nav-link-btn" onClick={goToInterview}>
            Interview
            </button>
             <button className="nav-link-btn" onClick={handleNewPage}>
            New Page
            </button>
            <button className="nav-link-btn" onClick={goToAptitude}>
            Aptitude
            </button>
            <button className='nav-btn nav-close-btn' onClick={showNavbar}>
                <FaTimes/>
            </button>
        </nav>
        <button className='nav-btn' onClick={showNavbar}><FaBars/></button>
        
    </header>
  )
}

export default Navbar
