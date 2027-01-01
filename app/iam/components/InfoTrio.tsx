import React from 'react'

const InfoTrio = () => {
  return (
    <div id='cards'>
      <div className='card' tabIndex={0}>
        <img src="https://www.theimpetus.site/_next/image?url=%2Fimages%2FintComms.png&w=256&q=75" alt="" />
        <h1>Interactive Industry-Academia Engagement</h1>
        <div className='content'>

          <p>Fostering strong communication between industry leaders, academicians, and students while streamlining campus engagement processes. This enables collaborative opportunities, addresses mutual needs effectively, and bridges the gap between academia and industry.</p>

        </div>
      </div>
      <div className='card' tabIndex={0}>
        <img src="https://www.theimpetus.site/_next/image?url=%2Fimages%2FcamEng.png&w=256&q=75" alt="" />
        <h1>Expert-Led Insights & Holistic Learning</h1>
        <div className='content'>
          <p>Offering expert-led discussion panels and meaningful interactions to provide a comprehensive understanding of diverse industry and academic needs. Through scenario-based discussions, participants gain valuable insights and a deeper learning experience.</p>

        </div>
      </div>
      <div className='card' tabIndex={0}>
        <img src="https://www.theimpetus.site/_next/image?url=%2Fimages%2FholPersp.png&w=256&q=75" alt="" />
        <h1>Innovative Practices for Future Growth</h1>
        <div className='content'>
          <p>Encouraging the adoption of innovative practices to meet the evolving demands of the academic and industrial landscape. By integrating real-world perspectives, participants are empowered to navigate industry changes and drive impactful solutions.</p>

        </div>
      </div>
    </div>
  )
}


export default InfoTrio
