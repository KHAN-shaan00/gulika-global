
import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import WhatsAppFab from './components/WhatsAppFab'
import ScrollToTop from './components/ScrollToTop'
import Home from './pages/Home'
import Founders from './pages/Founders'

function PageFade({ children }) {
  const { pathname } = useLocation()
  return (
    <div key={pathname} className="page-fade">
      {children}
    </div>
  )
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main>
        <PageFade>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/founders" element={<Founders />} />
          </Routes>
        </PageFade>
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  )
}