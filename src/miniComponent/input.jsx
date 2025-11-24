import React from "react";
import { useState } from "react";


export default function InputPassword({ type, img }) {
    const [look, setLook] = useState(false)


    const toggleHandle = () => {
        setLook(prev => !prev)
    }
    return (
        <div>
            <label className=" p-3 w-full border rounded-md flex   justify-end" htmlFor="">
                <input className="border-none flex-1 outline-none" placeholder="Pass" type={look ? 'text' : 'password'} />
                <button onClick={toggleHandle}>
                    {
                        look ?
                            <img src={'/openEye.svg'} alt="" width={20} height={20} />
                            :
                            <img src={'/closeEye.svg'} alt="" width={20} height={20} />

                    }

                </button>
            </label>
        </div >
    )
}
