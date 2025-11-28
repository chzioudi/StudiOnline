import React, { useRef } from 'react'
import './Testimonianze.css'
import { GrCaretNext } from "react-icons/gr";
import { GrCaretPrevious } from "react-icons/gr";
import u1 from '../../assets/u1.jpg'
import u2 from '../../assets/u2.jpg'
import u3 from '../../assets/u3.jpg'
import u4 from '../../assets/u4.jpg'
const Testimonianze = () => {
  
    const  slider = useRef();
     let transalteXx=0;

    const slideForward = () => {
        if(transalteXx > -50) {
            transalteXx -= 25;
        }
        slider.current.style.transform= `translateX(${transalteXx}%)`;
    }

    const slideBackward = () => {
          if(transalteXx < -50) {
            transalteXx += 25;
        }
        slider.current.style.transform= `translateX(${transalteXx}%)`;
    }
   

  return (
    <div className='Testimonianze'>
      <GrCaretNext className='next-btn' onClick={slideForward}/>
      <GrCaretPrevious className='prev-btn' onClick={slideBackward}/>
      <div className="slider">
        <ul ref={slider}>
            <li>
                <div className="slide">
                    <div className="user-info">
                        <img src={u1} alt="" />
                        <div>
                            <h3>Giulia R.</h3>
                            <span>, studentessa universitariao</span>
                        </div>
                    </div>
                    <p>
                        StudiOnline mi ha aiutato a organizzare lo studio in modo semplice ed efficace. Consigliatissimo!
                    </p>
                </div>
            </li>
            <li>
                <div className="slide">
                    <div className="user-info">
                        <img src={u2} alt="" />
                        <div>
                            <h3>Lisa L..</h3>
                            <span> laureando in Ingegneria</span>
                        </div>
                    </div>
                    <p>
                        Grazie a StudiOnline sono riuscito a superare l’esame più difficile del semestre. I materiali sono chiari e sempre aggiornati.
                    </p>
                </div>
            </li>
            <li>
                <div className="slide">
                    <div className="user-info">
                        <img src={u3} alt="" />
                        <div>
                            <h3>Margherita M.</h3>
                            <span> studente universitario</span>
                        </div>
                    </div>
                    <p>
                        Prima di usare StudiOnline, avevo difficoltà a seguire le lezioni online e a gestire i compiti. Con la piattaforma ho trovato guide chiare.
                    </p>
                </div>
            </li>
            <li>
                <div className="slide">
                    <div className="user-info">
                        <img src={u4} alt="" />
                        <div>
                            <h3>@studentefelice</h3>
                            <span> Instagram</span>
                        </div>
                    </div>
                    <p>
                        Ho trovato finalmente un metodo di studio che funziona per me! Grazie a StudiOnline sto migliorando giorno dopo giorno
                    </p>
                </div>
            </li>
        </ul>
      </div>
    </div>
  )
}

export default Testimonianze
