import React from 'react'
import Nav from './components/Nav'
import Cart from './pages/Cart'
import { BrowserRouter as Router,Routes,Route } from 'react-router-dom'
import Registration from './pages/Registration'

const App = () => {
  return (
    <>
    {/* <Registration/> */}
    <Router>
      <Nav/>
      <Routes>
        <Route path='/cart' element={<Cart/>}/>
      </Routes>
    </Router>
    </>
  )
}

export default App