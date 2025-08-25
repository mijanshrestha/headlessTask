import { useState } from 'react'

import Header from './cards/Header' 
import './App.css'
import Blogs from './blogs'
import BlogDetails from './blogDetails'
import ContentParagraph from './contentParagraph'
import { Route, Routes } from 'react-router-dom'

function App() {
  return (
    <>
    <Header/>
    
    <div className='content'>
      {/* <Blogs/> */}
        <ContentParagraph/>

    <Routes>
                <Route path="/" element={<Blogs />} />

    <Route path='/blog/:slug' element={<BlogDetails/>} />
    </Routes>
      </div>
  
        </>
  )
 
}

export default App
