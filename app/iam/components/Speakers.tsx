import React from 'react'

const Speakers = () => {
    const speakers = [
  { name: "", company: "", img: "" },
  { name: "", company: "", img: "" },
  { name: "", company: "", img: "" },
  { name: "", company: "", img: "" },
  { name: "", company: "", img: "" },
  { name: "", company: "", img: "" },
];

  return (
    <div>
      <h1 id='sp_head'>SPEAKERS</h1>
      <section className="speakers">
      {speakers.map((speaker, index) => (
        <div className="speaker" key={index}>
          <img src={speaker.img || undefined} alt={speaker.name} />
          <h2>{speaker.name}</h2>
          <p>{speaker.company}</p>
        </div>
      ))}
    </section>
    </div>
  )
}

export default Speakers
