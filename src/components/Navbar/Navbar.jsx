import React, { useEffect, useState } from 'react';
import './Navbar.css'
import { NavLink, useNavigate } from 'react-router-dom'

const Navbar = ({ scrollValue = 650 }) => {

  // EXISTING SCROLL STATE
  const [scrolled, setScrolled] = useState(false)

  // NEW: MOBILE MENU STATE
  // Ye mobile navbar open/close ke liye use ho raha hai
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {

    const handleScroll = () => {

      if (window.scrollY > scrollValue) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }

    }

    window.addEventListener('scroll', handleScroll)

    return () => window.removeEventListener('scroll', handleScroll)

  }, [scrollValue])

  const navigate = useNavigate()

  return (

    <nav className={scrolled ? "navbar active-navbar" : "navbar"}>

      {/* LOGO */}

      <div className="logo">

        <img src="/images/LOGO.jpeg" alt="" />

        <div className="logo-text">

          <h2>AFLISH GROUP</h2>

          <span className="typing-text">
            Empowering Humanity
          </span>

        </div>

      </div>

      {/* NEW: MOBILE MENU BUTTON */}
      {/* Mobile screen pe ☰ icon show hoga */}
      <div
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        ☰
      </div>

      {/* NAV LINKS */}

      {/* NEW:
          menuOpen true hoga to active-menu class add hogi
          jo mobile menu ko open karegi
      */}
      {/*<ul className={menuOpen ? "nav-links active-menu" : "nav-links"}>*/}

      <ul className={`nav-links ${menuOpen ? "active-menu" : ""}`}>
        <li>
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? "active" : ""
            }

            // NEW:
            // Link click hote hi mobile menu close ho jayega
            onClick={() => setMenuOpen(false)}
          >

            Home

          </NavLink>
        </li>

        <li>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              isActive ? "active" : ""
            }

            // NEW
            onClick={() => setMenuOpen(false)}
          >

            About

          </NavLink>
        </li>

        <li>
          <NavLink
            to="/services"
            className={({ isActive }) =>
              isActive ? "active" : ""
            }

            // NEW
            onClick={() => setMenuOpen(false)}
          >

            Services

          </NavLink>
        </li>

        <li>
          <NavLink
            to="/schemes"
            className={({ isActive }) =>
              isActive ? "active" : ""
            }

            // NEW
            onClick={() => setMenuOpen(false)}
          >

            Scheme

          </NavLink>
        </li>

        <li>
          <NavLink
            to="/gallery"
            className={({ isActive }) =>
              isActive ? "active" : ""
            }

            // NEW
            onClick={() => setMenuOpen(false)}
          >

            Gallery

          </NavLink>
        </li>

        <li>
          <NavLink
            to="/partners"
            className={({ isActive }) =>
              isActive ? "active" : ""
            }

            // NEW 
            onClick={() => setMenuOpen(false)}
          >

            Partners

          </NavLink>
        </li>

        <li>
          <NavLink
            to="/team"
            className={({ isActive }) =>
              isActive ? "active" : ""
            }

            // NEW
            onClick={() => setMenuOpen(false)}
          >

            Team

          </NavLink>
        </li>

        <li>
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              isActive ? "active" : ""
            }

            // NEW
            onClick={() => setMenuOpen(false)}
          >

            Contact

          </NavLink>
        </li>

      </ul>

      {/* BUTTON */}

      <div className="nav-btns">

        <button
          className="donate-btn"
          onClick={() => navigate('/donation')}
        >

          Donate Now

        </button>

      </div>

    </nav>
  )
}

export default Navbar