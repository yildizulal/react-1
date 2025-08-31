import React, { useEffect, useState } from 'react'
import './Navbar.css'
import { Link } from 'react-scroll';


const Navbar = () => {

  const [sticky, setSticky] = useState(false);

  useEffect(() => {
    window.addEventListener('scroll', () => {
      window.scrollY > 50 ? setSticky(true) : setSticky(false);
    })
  },[])

  const [mobileMenu, SetMobileMenu] = useState(false);
  const toggleMenu = () =>{
    mobileMenu? SetMobileMenu(false) : SetMobileMenu(true);
  }


  return (
    <nav className= {`container ${sticky? 'dark-nav' : '' }`}>
      <div className="logo-name">
        <i className="ri-graduation-cap-fill logo" ></i>
        edu
      </div>

      <ul className= {mobileMenu? '' : 'hidden-mobile-menu' }>
        <li><Link to = 'hero' smooth = {true} offset = {0} duration = {500}>Home</Link></li>
        <li><Link to = 'program' smooth = {true} offset = {-260} duration = {500}>Program</Link></li>
        <li><Link to = 'about' smooth = {true} offset = {-150} duration = {500}>About us</Link></li>
        <li><Link to = 'campus' smooth = {true} offset = {-260} duration = {500}>Campus</Link></li>
        <li><Link to = 'testimonials' smooth = {true} offset = {-260} duration = {500}>Testimonials</Link></li>
        <li><Link className='btn' to = 'contact' smooth = {true} offset = {-260} duration = {500}>Contact us</Link></li>
      </ul>
      <i class="ri-menu-line menu-icon" onClick={toggleMenu} ></i>
    </nav>
  )
}

export default Navbar
