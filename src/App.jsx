import { DarkModeProvider } from './context/DarkModeContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'

export default function App() {
  return (
    <DarkModeProvider>
      <Navbar />
      <Home />
      <Footer />
    </DarkModeProvider>
  )
}
