import React, { useContext } from "react";
import API from "./axiso";
import { useState, useEffect } from "react";
import { CartContext } from "../App";



function Cards({ searchQuery }) {
    const [data, setData] = useState([]);
    const [dataContext, setDataContext] = useContext(CartContext)
    
    useEffect(() => {
        API.get('/')
            .then((response) => {
                setData(response.data);
            })
            .catch((error) => {
                console.error("Ошибка при получении данных:", error);
            });
    }, []);

    const filteredProduct = data.filter(item =>
        item.product.toLowerCase().includes(searchQuery.toLowerCase())
    );

   

    function deleteCard(item) {
        setDataContext(prev => [...prev , item])
    }



    return (
        <div>
            <div>
                <ul className="flex flex-wrap ">
                    {filteredProduct.map(item => (
                        <li className="m-5 items-center flex  justify-center flex-col " key={item.id}>{item.product}  , <img src={item} alt="" width={200} height={200} /><button onClick={() => deleteCard(item)} className="mt-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-xl shadow-md transition duration-200">Buy</button> </li>
                    ))}
                </ul>
            </div>
        </div>
    )

}

export default Cards