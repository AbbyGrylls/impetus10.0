import React from 'react'

const PastSpeakers = () => {
    const speakers = [
  { name: "Mr. Raghvendra Mishra", company: "Lalbaba Engineering Limited", img: "https://www.theimpetus.site/_next/image?url=%2Fimages%2Fspeakers%2FRaghvendraKumar.jpeg&w=1920&q=75" },
  { name: "Mr. Naba Kumar Koner", company: "Chief General Manager(L.P.G), Eastern Zone, at Indian Oil Corporation Limited", img: "" },
  { name: "Mr. Surjeet Kumar", company: "Co-Founder & Director, of Agastya Invention Private Limited", img: "https://www.theimpetus.site/_next/image?url=%2Fimages%2Fspeakers%2FSurjeetKumar.jpeg&w=1920&q=75" },
  { name: "Mr. Rahul Gosh", company: "Senior Manager, at Maruti Suzuki India Limited", img: "https://www.theimpetus.site/_next/image?url=%2Fimages%2Fspeakers%2FRahulGosh.jpeg&w=1920&q=75" },
  { name: "Dr. Asim Ghosal", company: "Consulting Engineer, at GE Aerospace", img: "https://www.theimpetus.site/_next/image?url=%2Fimages%2Fspeakers%2FAsimK.jpeg&w=1920&q=75" },
  { name: "Mr. Manish Kumar Jha", company: "Deputy General Manager, at Power Finance Corporation Limited", img: "" },
  { name: "Mr. Deepayan Kumar Jha", company: "Managing Director, at Mahr Metrology India Private Limited", img: "https://www.theimpetus.site/_next/image?url=%2Fimages%2Fspeakers%2FDeepayanDas.jpeg&w=1920&q=75" }
];
  return (
      <>
      <h1 id='ps'>PAST-SPEAKERS</h1>
      <section className="pspeakers">
      {speakers.map((speaker, index) => (
        <div className="pspeaker" key={index}>
          <img src={speaker.img || undefined} alt={speaker.name} />
          <h2>{speaker.name}</h2>
          <p>{speaker.company}</p>
        </div>
      ))}
    </section>
    </>
  )
}

export default PastSpeakers
