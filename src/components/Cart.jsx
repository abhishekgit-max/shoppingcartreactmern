import React from 'react'
import '../../node_modules/bootstrap-icons/font/bootstrap-icons.min.css'

function Cart({ cart, setCart ,grandTotal,setGrandTotal}) {
  
  const increment = (c) => {
    cart.map((c1) => (c1.pid === c.pid ? c1.qty++ : c1.qty))
    setCart([...cart])
    setGrandTotal(grandTotal+c.price)
  }

  const decrement = (c) => {
  const updatedCart = cart.map((c1) =>
    c1.pid === c.pid && c1.qty > 1 ? { ...c1, qty: c1.qty - 1 } : c1
  );

  setCart(updatedCart);

  const newTotal = updatedCart.reduce((sum, c1) => sum + c1.price * c1.qty, 0);
  setGrandTotal(newTotal);
};


  const deleteItem = (c) => {
    setCart(cart.filter((c1) => c1.pid !== c.pid))
    setGrandTotal(grandTotal-c.price*c.qty)
  }

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-indigo-700 mb-4 text-center">
         Cart
      </h1>

      {cart.length === 0 ? (
        <h3 className="text-center text-gray-500 text-lg">Cart is Empty</h3>
      ) : (
        <ol className="space-y-4">
          {cart.map((c) => (
            <li
              key={c.pid}
              className="flex items-center justify-between bg-white shadow-lg rounded-xl p-4 hover:shadow-2xl transition-shadow duration-300"
            >
              
              <div className="flex items-center space-x-4">
                <img
                  src={c.imageurl}
                  alt={c.pname}
                  className="w-20 h-20 object-cover rounded-lg border"
                />
                <div>
                  <h2 className="text-lg font-semibold text-gray-800">
                    {c.pname}
                  </h2>
                  <p className="text-gray-600 text-sm">ID: {c.pid}</p>
                  <p className="text-green-600 font-bold">Price:
                    <i  className="bi bi-currency-rupee"></i> {c.price}
                  </p>
                  <p className="text-gray-500 text-sm">
                  Qty: {c.qty} | Total: <i className="bi bi-currency-rupee"></i>{c.qty * c.price}
                  </p>
                  
                </div>
              </div>
              

              
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => increment(c)}
                  className="w-12 h-12 flex items-center justify-center bg-green-300 text-black text-2xl font-bold rounded-full shadow-md hover:bg-green-400 transition"
                >
                  +
                </button>
                <button
                  onClick={() => decrement(c)}
                  className="w-12 h-12 flex items-center justify-center bg-orange-300 text-black text-2xl font-bold rounded-full shadow-md hover:bg-orange-400 transition"
                >
                  –
                </button>
                <i
                  className="bi bi-trash text-red-600 text-3xl cursor-pointer hover:text-red-800"
                  onClick={() => deleteItem(c)}
                ></i>
              </div>
            </li>
          ))}
        </ol>
      )}
      <div>
            {grandTotal!=0?
                <p className='font-bold text-3xl mt-4 text-red-600 '>
                    GrandTotal: <i className='bi bi-currency-rupee'></i>{grandTotal}
                </p>: ""
            }
      </div>
    </div>
  )
}

export default Cart
