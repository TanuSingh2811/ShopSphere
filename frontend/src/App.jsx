/* eslint-disable no-unused-vars */
import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Collection from './pages/Collection'
import Home from './pages/Home'
import About from './pages/About'
import Cart from './pages/Cart'
import Login from './pages/Login'
import Orders from './pages/Orders'
import Product from './pages/Product'
import Placeorder from './pages/Placeorder'
import Contact from './pages/Contact'
import Verify from './pages/Verify'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Search from './components/Search'

import { ToastContainer, toast } from 'react-toastify';
 
const App = () => {
  return (
    <div className="px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw]">
      <ToastContainer/>
    <Navbar/>
 <Search />
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/About' element={<About />} />
      <Route path='/Cart' element={<Cart />} />
      <Route path='/Contact' element={<Contact />} />
      <Route path='/Collection' element={<Collection />} />
      <Route path='/login' element={<Login />} />
      <Route path='/orders' element={<Orders />} />
      <Route path='/Product/:ProductId' element={<Product />} />
      <Route path='/place-order' element={<Placeorder />} />
      <Route path='/verify' element={<Verify />} />
      

    </Routes>
    <Footer/>
    </div>
  )
}

export default App
