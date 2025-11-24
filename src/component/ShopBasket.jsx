import React, { useContext } from "react";
import { CartContext } from "../App";
import { useNavigate } from "react-router";

function ShopBasket() {
    const navigate = useNavigate()
    const [cart, setCart] = useContext(CartContext);
    const [regCon, setRegCon] = useContext(CartContext);

    function Return() {
        navigate('/')
    }

    function Auth() {
        if (regCon) {
            navigate('/auth');
        } else {
            alert("everything bought")
            console.log("User is registered:", regCon);
        }

    }


    function Delete(id) {
        setCart(prev => prev.filter(item => item.id !== id))
    }


    return (
        <div>
            <button onClick={Return} type="button" className="mb-20 mt-2 text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800">Back</button>
            <button onClick={Auth} type="button" className="mb-20 mt-2 text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800">Buy</button>
            <div className="flex flex-wrap gap-10">
                {
                    cart.map(item => (
                        <li className="flex flex-col items-center">{item.product} , <img src={item} alt="" width={200} height={200} /><button className="mb-20 mt-2 text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2" onClick={() => Delete(item.id)}>Delete</button></li>
                    ))

                }
            </div>

        </div>
    )
}

export default ShopBasket