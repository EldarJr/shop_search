import React from "react";
import Cards from "../miniComponent/cards";
import { useState } from 'react';
import { useNavigate } from 'react-router';



function ShopMain() {
    const [searchQuery, setSearchQuery] = useState('');
    const navigate = useNavigate();

    const handleSearch = (e) => {
        e.preventDefault();
        const inputValue = e.target.elements['default-search'].value;
        setSearchQuery(inputValue);
    };

    function basket(){
        navigate('/basket')
    }

    function auth(){
        navigate('/auth')
    }

    function histor(){
        navigate('/histor')
    }

    return (
        <header className='mt-10'>
            <div className='max-w-[1440px] w-full m-auto no-underline'>
                <div className=''>
                    <div>
                        <div className='flex justify-center gap-5 items-center'>
                            <div className="flex flex-row items-center text-center">
                                {/* <img className="" src="./Checkered Circle Taxi Frame.jpg" alt="" width={80} height={80} /> */}

                            </div>
                            <div>
                                <form className="max-w-md mx-auto" onSubmit={handleSearch}>
                                    <label htmlFor="default-search" className="mb-2 text-sm font-medium text-gray-900 sr-only">Search</label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                                            <svg className="w-4 h-4 text-gray-500 dark:text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20">
                                                <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z" />
                                            </svg>
                                        </div>
                                        <input
                                            type="search"
                                            id="default-search"
                                            className="block w-96 p-3 ps-10 text-sm text-gray-900 border border-gray-300 rounded-lg bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                            placeholder="Search Mockups, Logos..."
                                            onChange={(e) => setSearchQuery(e.target.value)}
                                            required
                                        />
                                        <button type="submit" className="text-white absolute end-1.5 bottom-1 bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-4 py-2 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">Search</button>
                                    </div>
                                </form>
                            </div>
                            <div>
                                <img onClick={basket} width={35} src="/public/basket.jpeg" alt="" />
                            </div>
                            <div>
                                <button onClick={auth} type="button" class="mt-2 text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800">Register</button>
                            </div>
                            <div>
                                <button onClick={histor} type="button" class="mt-2 text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800">Histor</button>
                            </div>
                        </div>
                    </div>

                    <div className="">
                        <Cards searchQuery={searchQuery}/>
                    </div>

                </div>

            </div>
        </header>
    )
}

export default ShopMain