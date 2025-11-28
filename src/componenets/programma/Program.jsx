import React from 'react'
import './Program.css';
import program1 from '../../assets/p1.jpg'
import program2 from '../../assets/p2.jpg'
import program3 from '../../assets/p3.jpg';
import { FaGraduationCap } from "react-icons/fa";
import { LiaGraduationCapSolid } from "react-icons/lia";
import { PiGraduationCapBold } from "react-icons/pi";

const Program = () => {
  return (
    <div className='programi'> 
      <div className="programa">
        <img src={program1} alt="" />
        <div className="caption">
            <FaGraduationCap className='img'/>
            <p>Titolo di laurea</p>
        </div>
      </div>
      <div className="programa">
        <img src={program2} alt="" />
          <div className="caption">
            <LiaGraduationCapSolid  className='img'/>
            <p>Laurea magistrale</p>
        </div>
      </div>
      <div className="programa">
        <img src={program3} alt="" />
          <div className="caption">
            <PiGraduationCapBold className='img'/>
            <p>Post-laurea</p>
        </div>
      </div>
    </div>
  )
}

export default Program
