import './App.scss'
import {Routes, Route} from 'react-router-dom'
import ScrollToTop from './components/Misc/scrollToTop'
import Layout from './components/Layout'
import Home from './components/Home'
import Contact from "./components/Contact"
import Blog from "./components/Blog"
import Work from "./components/Work"

function App() {
  return (
  <><ScrollToTop/>
  <Routes>
    
    <Route path="/" element={<Layout />}>
      <Route path="Contact" element={<Contact />} />
      <Route path="Home" element={<Home />} />
      <Route path="Blog" element={<Blog />} />
      <Route path="Work" element={<Work />} />
    </Route>
  </Routes>
  </>
  )
}

export default App
