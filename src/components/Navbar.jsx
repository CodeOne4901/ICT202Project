import { useState } from 'react'
import './Navbar.css'

function Navbar({myName}) {
    const [menuOpen, setMenuOpen]=useState(false) //An attempt to make the navbar a closed menu by default

    function toggleMenu() {
        setMenuOpen(!menuOpen); //Inverts the operation, off becomes on and on becomes off
    }

    return (
        <nav className = "navbar">
            <div className = "navbar_brand">
                <span className = "navbar_logo">0</span>
                <span className = "navbar_name">{myName}</span>
            </div>
            <button className="navbar_menu" onClick={toggleMenu}>
                {
                    //On click, it calls the function and checks whether it's open or not
                    menuOpen? 'X' : "☰" //If it's open, X, else ☰
                }
            </button>

            <ul className = "navbar_links">
                <li><a href = "#home">Home</a></li>
                <li><a href = "#about">About</a></li>
                <li><a href = "#skills">Skills</a></li>
                <li><a href = "#projects">Projects</a></li>
                <li><a href = "#education">Education</a></li>
                <li><a href = "#contact">Contact</a></li>
            </ul>
        </nav>
    )
}

export default Navbar