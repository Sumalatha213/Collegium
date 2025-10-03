import { useState } from 'react'
import React from 'react'
import MainTweet from './TweetsPage/MainTweets'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './TweetsPage/HomePage'
import Dashboard from './TweetsPage/Template'
import Profile1 from './TweetsPage/profile'
import Main from './components/Main/Main'
// import ComplaintForm from './Report/HygienePortal'
import ProfilePage from './TweetsPage/DonationPage'


function App() {
 

  return (
    <>
      
         <BrowserRouter>
      <Routes>
         <Route path='/' element={<MainTweet/>}></Route>
         <Route path='/Home' element={ <Dashboard />} >
        
         </Route>
         <Route path='/Profile' element={<ProfilePage />}></Route>
        
    
      </Routes>
    </BrowserRouter>
    {/* <Home /> */}
    {/* <Profile1 /> */}
   
    {/* <App12 /> */}
  
    </>
  )
}

export default App
