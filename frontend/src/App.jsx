import React, { useContext } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Profile from './pages/Profile';
import {Toaster} from 'react-hot-toast';
import { AuthContext } from '../context/AuthContext';
import bgImage from './assets/bgImage.svg';

function App() {

  const {authUser} = useContext(AuthContext);

  return (
    <div  style={{ backgroundImage: `url(${bgImage})` }}
      className="bg-cover bg-center min-h-screen">
      <Toaster/>
      <Routes>
        <Route path='/' element={authUser ? <Home/> : <Navigate to='/login'/>}/>
        <Route path='/login' element={!authUser ? <Login/> : <Navigate to='/'/>}/>
        <Route path='/profile' element={authUser ? <Profile/> : <Navigate to='/'/>}/>
      </Routes>
      
    </div>
  )
}

export default App
