import React from 'react'
import { FaArrowAltCircleRight } from "react-icons/fa";

import './Hero.css'
const Hero = () => {
  return (
    <div className='hero container '>
      <div className="hero-text">
        <h2>
            <span>STUDIONLINE</span>Le Migliori Risorse per Imparare da Casa
        </h2>
         <p>
            StudiOnline ti offre risorse chiare e strumenti pratici per studiare da casa in modo semplice ed efficace. Scopri guide, consigli e materiali utili per migliorare il tuo metodo di studio e raggiungere i tuoi obiettivi rapidamente
         </p>
         <button className='btn'>
            Legge di piu <FaArrowAltCircleRight />

         </button>
        </div>
    </div>
  )
}

export default Hero
