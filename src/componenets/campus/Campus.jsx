import React from 'react'
import './Campus.css'
import g1 from '../../assets/g1.jpg'
import g2 from '../../assets/g2.jpg'
import g3 from '../../assets/g3.jpg'
import g4 from '../../assets/g4.jpg'

const Campus = () => {
  return (
    <div className='campus'> 
      <div className="galleria">
       <img src={g1} alt="" />
        <img src={g2} alt="" />
         <img src={g3} alt="" />
          <img src={g4} alt="" />
      </div>
      <button className='btn'> Vedi di più qui &rarr;</button>
    </div>
  )
}

export default Campus
