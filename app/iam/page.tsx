import OpeningFrame from './components/OpeningFrame'
import InfoTrio from './components/InfoTrio'
import Timebar from './components/Timebar'
import Gallery from './components/Gallery'
import PastSpeakers from './components/PastSpeakers'
import Speakers from './components/Speakers'
import Takeaways_Benefits from './components/Takeaways_Benefits'

export default function Home() {
  return (
    <>
      <OpeningFrame />
      <Timebar />
      <InfoTrio />
      <Speakers />
      <Gallery />
      <Takeaways_Benefits />
      <PastSpeakers />
    </>
  )
}
