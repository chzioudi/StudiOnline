import React, { useEffect, useState } from 'react'
import './Navbar.css';
import { SiScikitlearn } from "react-icons/si";
import { Link } from "react-scroll";
import { GiHamburgerMenu } from "react-icons/gi";


const Navbar = () => {
  const [sticky,setSticky] = useState(false);

  useEffect(() => {
    window.addEventListener("scroll",() =>{
      window.scrollY > 50  ? setSticky(true) : setSticky(false)
    })
  },[])

  const [mobileMenu,setMobileMenu]=useState(false)
  const toggleMenu =() =>{
 mobileMenu ? setMobileMenu(false) : setMobileMenu(true)
  }
  return (
    <nav className={`container ${sticky ? 'blue-nav' : ''}`}>
      <SiScikitlearn className='logo' />
      <ul className={mobileMenu? '': 'hide-mobile'}>
        <li><Link to="hero" smooth={true} offset={0} duration={500}>Home</Link></li>
        <li><Link to="programi" smooth={true} offset={-260} duration={500}>Programma</Link></li>
        <li><Link to="about" smooth={true} offset={-150} duration={500}>About us</Link></li>
        <li><Link to="campus" smooth={true} offset={-260} duration={500}>Campus</Link></li>
        <li><Link to="Testimonianze" smooth={true} offset={-260} duration={500}>Testimoni</Link></li>
        <li><button className='btn'>Contatti</button></li>
      </ul>
      <GiHamburgerMenu className='ham' onClick={toggleMenu}/>

    </nav>
  )
}

export default Navbar
