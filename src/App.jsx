import Header from './components/Header.jsx'
import HeroSlider from './components/HeroSlider.jsx'
import StationheadSection from './components/StationheadSection.jsx'
import VideoSlider from './components/VideoSlider.jsx'
import FollowSection from './components/FollowSection.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <HeroSlider />
        <StationheadSection />
        <VideoSlider />
        <FollowSection />
      </main>
      <Footer />
    </>
  )
}
