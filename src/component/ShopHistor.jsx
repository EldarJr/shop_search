import React, { useContext } from "react";
import { useLocation, useNavigate } from 'react-router';
import { CartContext } from "../App";



function ShopHistor() {
    const navigate = useNavigate()
    function Return() {
        navigate('/')
    }
    const [cart] = useContext(CartContext);


    return (
        <div>
            <button onClick={Return} type="button" class="mb-20 mt-2 text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800">Back</button>
            <div className="flex flex-wrap gap-10">
                {
                    cart.map(item => (
                        <li>{item.product} , <img src={item.img} alt="" width={200} height={200}/></li>
                    ))

                }
            </div>

        </div>
    )
}

export default ShopHistor