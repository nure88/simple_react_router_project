import React from 'react'
import Navbar from '../Navbar/Navbar'
import { Outlet } from 'react-router'
import Footer from '../footer/Footer'

const Root = () => {
  return (
    <div className='flex flex-col min-h-screen'>
     <div className='mb-4'>
       <Navbar />
     </div>
     <div className='max-w-screen mx-auto flex-1 w-full'>
         <Outlet />

     </div>
      <div className=''>
        <Footer />
      </div>
    </div>
  )
}

export default Root
