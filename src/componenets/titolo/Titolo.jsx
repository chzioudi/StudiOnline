import React from 'react'
 import './Titolo.css';
 
const Titolo = ({subtitolo, titolo}) => {
  return (
    <div className='titolo'>
      <p>{subtitolo}</p>
      <h2>{titolo}</h2>
    </div>
  )
}

export default Titolo
