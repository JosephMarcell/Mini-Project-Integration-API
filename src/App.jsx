import { Route, Routes } from 'react-router-dom'
import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'
import { footerLinks, navLinks, socialIcons } from './data/marketplace.js'
import HomePage from './pages/HomePage.jsx'

function App() {
  return (
    <>
      <Header logo="/assets/logo.svg" navLinks={navLinks} loginHref="#" />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>

      <Footer links={footerLinks} socialIcons={socialIcons} />
    </>
  )
}

export default App
