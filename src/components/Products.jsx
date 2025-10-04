import React, { useState } from 'react'
import axios from 'axios'
import '../../node_modules/bootstrap-icons/font/bootstrap-icons.min.css'

function Products({ cart, setCart ,grandTotal,setGrandTotal}) {
  const [resp, setResponse] = useState([]) //Array of JSON objects

  const viewProducts = () => {
    axios
      .get('http://localhost:9000/api/getallProducts')
      .then((response) => {
        setResponse(response.data)
      })
      .catch((err) => {
        console.log(err)
      })
  }

  const addToCart = (prod) => {
    if (cart.find((c) => c.pid === prod.pid)) {
      alert('Item already exists')
    } else {
      setResponse(
        resp.map((c1) => (c1.pid === prod.pid ? { ...c1, qty: 1 } : c1))
      )
      setCart([...cart, prod])
      setGrandTotal(grandTotal+prod.price)
    }
  }

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-indigo-700 mb-6 text-center">
         Products
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {resp.map((prod) => (
          <div
            key={prod.pid}
            className="bg-white shadow-lg rounded-2xl p-6 flex flex-col items-center hover:shadow-2xl transition-shadow duration-300"
          >
            <img
              src={prod.imageurl}
              alt={prod.pname}
              className="w-32 h-32 object-cover rounded-lg mb-4 border"
            />
            <h2 className="text-lg font-semibold text-gray-800">
              {prod.pname}
            </h2>
            <p className="text-gray-600 text-sm">ID: {prod.pid}</p>
            <p className="text-green-600 font-bold mt-1">Price:
            <i className="bi bi-currency-rupee"></i>{prod.price}
            </p>
            <p className="text-gray-500 text-sm">Qty: {prod.qty}</p>


            
            <button
              onClick={() => addToCart(prod)}
              className="mt-4 w-full py-3 text-lg font-semibold bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl shadow-md hover:from-indigo-600 hover:to-purple-700 transform hover:scale-105 transition-all duration-300"
            >
               Add to Cart
            </button>
          </div>
        ))}
      </div>

      <div className="flex justify-center mt-8">
        <button
          onClick={viewProducts}
          className="px-6 py-3 bg-gradient-to-r from-green-400 to-green-600 text-white font-semibold rounded-xl shadow-lg hover:from-green-500 hover:to-green-700 transition-all"
        >
          View Products
        </button>
      </div>
    </div>
  )
}

export default Products
