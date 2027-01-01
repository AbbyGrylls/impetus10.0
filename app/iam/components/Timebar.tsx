import React from 'react'

const Timebar = () => {
  return (
    <div id='stats'>
      <div className='stat'><h1>1.5</h1><small>Days</small></div>
      <div className='stat'><h1>50</h1><small>Speakers</small></div>
      <div className='stat'><h1>250</h1><small>Attendees</small></div>
      <div className='stat'><h1 style={{color:'red'}}>•LIVE</h1><small>Unlimited Streaming</small></div>
    </div>
  )
}

export default Timebar
