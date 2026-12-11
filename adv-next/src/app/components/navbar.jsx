"use client";

import React from "react";

function Navbar() {
    function handleNavigation(event) {
        const href = event.currentTarget.getAttribute("href");
        const target = document.getElementById(event.currentTarget.hash.slice(1));

        if (!href || !target) {
            return;
        }

        event.preventDefault();
        window.history.pushState(null, "", href);
        target.scrollIntoView({
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
                ? "auto"
                : "smooth",
            block: "start",
        });
    }

    return (
        <nav className="navbar">
            
            <ul className="nav-links">
                <li><a href="#home" onClick={handleNavigation}>Home</a></li>
                <li><a href="#about" onClick={handleNavigation}>About</a></li>
                <li><a href="#projects" onClick={handleNavigation}>Projects</a></li>
                <li><a href="#contact" onClick={handleNavigation}>Contact</a></li>
            </ul>
        </nav>
    );
}

export default Navbar;
