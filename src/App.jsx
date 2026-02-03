import { BrowserRouter, Routes, Route, Link} from 'react-router-dom'
import './App.css'
import HomePage from './pages/homepage.jsx'
import About from './pages/about.jsx'
import Contact from './pages/Contact.jsx'

function App() {

  return (
    <>
    <div className='maincontainer'>
    <BrowserRouter>
    <nav className='navs'>
      <Link to="/" style={{marginLeft: "100px", padding: "40px"}} >Home</Link>
      <Link to="/about" style={{padding: "40px"}} >About</Link>
      <Link to="/contact" style={{padding: "40px"}}   >Contact</Link>
    </nav>

    <Routes>
      <Route path='/' element={<HomePage />} />
      <Route path='/about' element={<About />} />
      <Route path='/contact' element={<Contact />} />
    </Routes>
    </BrowserRouter>
    </div>
    </>
    
  );
}

export default App
