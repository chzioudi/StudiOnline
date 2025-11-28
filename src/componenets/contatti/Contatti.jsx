import React from 'react'
import { useState } from 'react';
import './Contatti.css'
import { MdOutlineMessage } from "react-icons/md";
import { MdEmail } from "react-icons/md";
import { FaPhoneAlt } from "react-icons/fa";
import { GiPositionMarker } from "react-icons/gi";

const Contatti = () => {
    const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    formData.append("access_key", "702c4f0e-4c51-4d07-97f7-e056ccdc7dd8");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();
    setResult(data.success ? "Success!" : "Error");
  };
  return (
    <div className='contatti'>
          <div className="contatti-col">
              <h3>Mandaci un messaggio<MdOutlineMessage className='msg' />
             </h3>
              <p>
                Per qualsiasi domanda o informazione, il nostro team è a tua disposizione. Contattaci e ti risponderemo il prima possibile." 
              </p>
              <ul>
                <li ><MdEmail className='mail-icon'/>contact@studiline.it </li>
                <li > <FaPhoneAlt className='mail-icon'/>0039 0212345</li>
                <li><GiPositionMarker className='mail-icon'/>Via garibakldi 45, Roma .</li>
              </ul>
            </div>
            <div className="contatti-col">
              <form onSubmit={onSubmit}>
                <label htmlFor="">Nome</label>
                 <input type="text" name="name" id=""  placeholder='svrivi il tuo nome' required/>
                 <label htmlFor="Telefono">Telefono</label>
                  <input type="tel" name="phone" id=""placeholder='Scrivi il tuo numero' />
                <label htmlFor="">Messaggio</label>
                <textarea required placeholder='Scrivici un messaggio' rows="6" name="" id=""></textarea>
                 <button type="submit" className='btn'>invia &rarr;</button>
                  </form>
                  <span>{result}</span>
            </div>   
      
    </div>
  )
}
import './contatti.css'
export default Contatti
