import axios from "axios";
import { useAuthStore } from "../store/auth.store";

////////////////////////////

// https://nu.tipo.lol/admin
//
//            __
//            ||
//            \/
//
// admin@example.com - адрес 
// 123456 - пароль

////////////////////////////

export const api = axios.create({ // - позволяет создать свой axios с определенными настройками
    baseURL: 'https://nu.tipo.lol',
    headers: {
        'Content-Type': 'application/json'
    }
})

api.interceptors.request.use(
    (config) => {
        // const { accessToken } = useAuthStore(); // - нельзя вызывать такие импорты не в компоненты
        
        const accessToken = localStorage.getItem('accessToken');

        if (accessToken) {
            config.headers.Authorization = `Bearer ${accessToken}`;
        }

        return config;
    },
    (error) => Promise.reject(error)
)