import React from 'react'
import Welcome from './Welcome'

const Saranya = () => {
  return (
    <div style={{ textAlign: "center", marginTop: "50px", fontFamily: "Arial" }}>
      <h1>Welcome</h1>

      
      <Welcome name="Deepak" />
      <Welcome name="Tom" />
      <Welcome name="Jerry" />
      <Welcome name="Riya" />
    </div>

  )
}

export default Saranya
