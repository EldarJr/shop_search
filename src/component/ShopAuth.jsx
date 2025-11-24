import React, { useContext, useState } from "react";
import { useNavigate } from 'react-router';
import { CartContext } from "../App";
import Input from "../miniComponent/input";
import InputPassword from "../miniComponent/input";


function ShopAuth() {
    const [img, setImg] = useState("/closeEye.svg")
    const [type, setType] = useState("password")
    const navigate = useNavigate();
    const [regCon, setRegCon] = useContext(CartContext);

    function Return() {
        navigate('/')
    }

    function check() {
        setRegCon(true)
        navigate('/basket')
    }

    return (
        <div className="mt-30">
            <div className="flex flex-row justify-center justify-between gap-25 ">
                <div className="flex flex-col text-start gap-[35px]">
                    <h1 className="text-[60px] font-semibold w-[340px]">Let’s Work Together!</h1>
                    <p className="w-[300px] text-gray-600">I would like to meet with you to discuss something and opportunities for collaboration.</p>
                    <div className="flex flex-col text-start items-start gap-5">
                        <div className="flex flex-row justify-center items-center gap-2">
                            <img src="public/cantacts/first.svg" alt="" />
                            <h1>info@yourdomain.com</h1>
                        </div>
                        <div className="flex flex-row justify-center items-center gap-2">
                            <img src="public/cantacts/secon.svg" alt="" />
                            <h1 className="w-[260px]">Jl KH Samanhudi Metro Atom Plaza Bl AKS 1/11, Dki Jakarta</h1>
                        </div>
                        <div className="flex flex-row justify-center items-center gap-2">
                            <img src="public/cantacts/three.svg" alt="" />
                            <h1>+62 (0) 000 0000 00</h1>
                        </div>
                    </div>
                </div>


                <div className="flex max-w-[550px] w-full flex-col justify-center items-center gap-[30px] items-start">

                    <label className="p-3 w-full border rounded-md flex justify-end" htmlFor="">
                        <input className="border-none flex-1  outline-none" placeholder="FullName" type="text" />
                    </label>

                    <label className=" p-3 w-full border rounded-md flex   justify-end" htmlFor="">
                        <input className="border-none flex-1 outline-none" placeholder="info@yourdomain.com" type="text" />
                    </label>

                    < InputPassword type={type} img={img} />
                    < InputPassword type={type} img={img} />

                    <div className="flex gap-3">
                        <button onClick={check} className="bg-blue-700 flex flex-row justify-center items-center text-center text-white pt-5 pb-5 pr-10 pl-10 rounded-xl gap-3">Registr <img src="public/strelak_dva.svg" alt="" /></button>
                        <button onClick={Return} className="bg-blue-700 flex flex-row justify-center items-center text-center text-white pt-5 pb-5 pr-10 pl-10 rounded-xl gap-3">Back <img src="public/strelak_dva.svg" alt="" /></button>
                    </div>
                </div>

            </div>
        </div>
    )
}

export default ShopAuth