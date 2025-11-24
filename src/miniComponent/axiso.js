import axios from "axios";
import React from "react";


const API = axios.create({
    baseURL: `https://67adabd93f5a4e1477de930e.mockapi.io/eldar/pop/cards`,
    headers: {
        'Content-Type': 'application/json'
    },
})


export default API
