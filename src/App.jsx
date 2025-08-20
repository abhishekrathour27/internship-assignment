import { useState } from 'react'
import './App.css'
import { BrowserRouter as Router,Routes,Route } from 'react-router-dom'
import LandingPage from './screens/landing-page/LandingPage'
import Login from './screens/login/Login'
import Signup from './screens/signup/Signup'
import MyProfile from './screens/myProfile/MyProfile'

function App() {

  return (
     <Router>
        <Routes>
            <Route path='/' element={<LandingPage/>}/>
            <Route path='/login' element={<Login/>}/>
            <Route path='/signup' element={<Signup/>}/>
            <Route path='/myProfile' element={<MyProfile/>}/>
        </Routes>
     </Router>
  )
}

export default App
