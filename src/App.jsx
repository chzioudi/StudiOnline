import React, { useState } from 'react'
import Navbar from './componenets/navbar/Navbar'
import Hero from './componenets/hero/Hero'
import Program from './componenets/programma/Program'
import Titolo from './componenets/titolo/Titolo'
import About from './componenets/about/About'
import Campus from './componenets/campus/Campus'
import Testimonianze from './componenets/Testimonianze/Testimonianze'
import Contatti from './componenets/contatti/Contatti'
import Footer from './componenets/footer/Footer'
import Video from './componenets/video/Video'
const App = () => {
  const [play,setPlay]=useState(false);

  return (
    <div>
      <div className="container">
      <Navbar/>
      </div> 
      <Hero/>
      <div className="container">
        <Titolo subtitolo='i nostri programma' titolo='cosa offraimo'/>
        <Program/>
        <About setPlay={setPlay}/>
        <Titolo subtitolo='Galleria' titolo='Campus foto'/>
        <Campus/>
        <Titolo subtitolo='Testimonianze' titolo='Cosa dicono di noi'/>
        <Testimonianze/>
        <Titolo subtitolo='Contattaci' titolo='Mettiti in contatto'/>
        <Contatti/>
        <Footer/>
      </div>
      <Video play={play} setPlay={setPlay}/>
    </div>
  )
}

export default App
