import {  useState } from 'react'
import reactLogo from './assets/react.svg'
import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router';
import ShopMain from './component/ShopMain';
import ShopHistor from './component/ShopHistor';
import ShopBasket from './component/ShopBasket';
import ShopAuth from './component/ShopAuth';
import React, { createContext, useContext } from 'react';


export const CartContext = createContext([])



function App() {
  const [cart , setCart] = useState([])
  const [regCon , setRegCon] = useState(false)

  return (
    <>
      <div>

        <CartContext.Provider  value={[cart , setCart , regCon , setRegCon ]}>
          <Router>
            <Routes>
              <Route path="/" element={<ShopMain />} />
              <Route path='/histor' element={<ShopHistor />} />
              <Route path='/basket' element={<ShopBasket />} />
              <Route path='/auth' element={<ShopAuth />} />
            </Routes>
          </Router>
        </CartContext.Provider>

      </div>
    </>
  )
}

export default App
