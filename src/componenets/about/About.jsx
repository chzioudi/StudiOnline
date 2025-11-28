import React from 'react'
import './About.css';
import about  from '../../assets/about.jpg'
import { FaPlay } from "react-icons/fa";


const About = ({setPlay}) => {
  return (
    <div className='about'>
      <div className="about-left">
        <img src={about} alt="" className='about-img'/>
        <FaPlay className='about-icon' onClick={() => {
          setPlay(true)
        }}/>

      </div>
      <div className="about-right">
        <h3>La nostra università</h3>
        <h2>Prepariamo i leader di domani, a partire da oggi</h2>
        <p>StudiOnline è una piattaforma educativa innovativa dedicata a studenti e professionisti che vogliono crescere e apprendere in modo efficace. Offriamo corsi online, guide pratiche e risorse digitali per migliorare il metodo di studio, acquisire nuove competenze e prepararsi al futuro. Con StudiOnline, formiamo oggi i leader di domani, fornendo strumenti e supporto per eccellere negli studi e nella carriera.</p>
      </div>
    </div>
  )
}

export default About
