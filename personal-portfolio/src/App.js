import './App.scss'
import {Routes, Route} from 'react-router-dom'
import Layout from './components/Layout'
import Home from './components/Home'
import Contact from "./components/Contact"
import About from "./components/About"
import Work from "./components/Work"

function App() {
  return (
  <>
  <Routes>
    <Route path="/" element={<Layout />}>
      <Route path="Contact" element={<Contact />} />
      <Route path="Home" element={<Home />} />
      <Route path="About" element={<About />} />
      <Route path="Work" element={<Work />} />
    </Route>
  </Routes>
  </>
  )
}

export default App
