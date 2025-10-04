import { useState } from 'react'
import axios from 'axios'
import './App.css'
import Cart from './components/Cart'
import Products from './components/Products'
import Heading from './components/Heading'

function App() {
  const [cart,setCart]=useState([])
  const [grandTotal,setGrandTotal]=useState(0)
  return (
    <>
    <Heading></Heading>
    <div style={{display:'flex',flexDirection:'row',gap:'100px',marginLeft:'150px'}}>
      <Products cart={cart} setCart={setCart} grandTotal={grandTotal} setGrandTotal={setGrandTotal}></Products>
      <Cart cart={cart} setCart={setCart} grandTotal={grandTotal} setGrandTotal={setGrandTotal}></Cart>
    </div> 
    </>
  )
}

export default App
