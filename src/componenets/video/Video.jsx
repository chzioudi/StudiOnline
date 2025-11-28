import React, { useRef } from 'react'
import './Video.css'
import videoSrc from '../../assets/studioonline.mp4'

const Video = ({ play, setPlay }) => {

  const player = useRef(null)

  const close = (e) => {
    if (e.target === player.current) {
      setPlay(false)
    }
  }

  return (
    <div 
      className={`video ${play ? '' : 'hide'}`} 
      ref={player} 
      onClick={close}
    >
      <video src={videoSrc} autoPlay muted controls></video>
    </div>
  )
}

export default Video
