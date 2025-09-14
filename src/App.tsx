import Navigation from './components/Navigation'
import HeroSection from './components/HeroSection'
import CoursesSection from './components/CoursesSection'
import TestimonialsSection from './components/TestimonialsSection'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-[#121A21] flex flex-col">
      <Navigation />
      <div className="flex flex-col flex-1">
        <HeroSection />
        <CoursesSection />
        <TestimonialsSection />
      </div>
      <Footer />
    </div>
  )
}

export default App
