import axios from "axios"
//export const BASE_URL = "http://127.0.0.1:8000";
export let BASE_URL;
const dev = true;

if (dev) {
    BASE_URL = "http://127.0.0.1:8000";
} else {
    BASE_URL = "https://orbicularly-nonexpanded-shella.ngrok-free.dev" //"https://backend-laravel-itna.onrender.com"; //import.meta.env.VITE_API_URL;
}


//export const BASE_URL_API = BASE_URL + "/api";
export const BASE_URL_API = `${BASE_URL}/api`;

/*export default function Api(){ //para peticiones administrativas

    //const token = "ABC.XYZ.ZXC"
    const token = localStorage.getItem("access_token");

    const api = axios.create({
        baseURL: BASE_URL_API,
        headers: {
            'Accept': 'application/json',
            'Authorization' : 'Bearer ' + token
        }
    })

    //interceptor
    api.interceptors.response.use(
        (response) => {
            return response;
        },
        (error) =>{
            //error 401 (auth)
            if(error.response?.status === 401){
                localStorage.removeItem("access_token");
                location.href = "/auth/login"
            }

            return Promise.reject(error);
        }
    )
    return api;
}*/

export default function Api() {

    const api = axios.create({
        baseURL: BASE_URL_API,
        headers: {
            'Accept': 'application/json'
        }
    });

    // ✅ Inyectar token SIEMPRE antes del request
    api.interceptors.request.use(config => {
        const token = localStorage.getItem("access_token");
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    });

    api.interceptors.response.use(
        (response) => response,
        (error) => {
            if (error.response?.status === 401) {
                const currentPath = window.location.pathname;

                // Evitar loop infinito si ya estamos en login
                if (!currentPath.includes('/auth/login')) {
                    localStorage.removeItem("access_token");
                    location.href = "/auth/login";
                }
            }
            return Promise.reject(error);
        }
    )

    return api;
}


export function ApiAuth() { //para peticiones publicas

    const api = axios.create({
        baseURL: BASE_URL_API,
        headers: {
            'Accept': 'application/json'
        }
    })

    //interceptor
    api.interceptors.response.use(
        (response) => {
            return response;
        },
        (error) => {
            //error 401 (auth)
            const originalRequest = error.config;

            if (error.response?.status === 401) {

                // Si es una petición al endpoint de login, no redirigimos
                if (originalRequest.url.includes('/auth/login')) {
                    // Dejamos que el componente maneje el error
                    return Promise.reject(error);
                }

                localStorage.removeItem("access_token");
                location.href = "/auth/login"
            }

            return Promise.reject(error);
        }
    )
    return api;
}

// funcion que estaba original para peticiones publicas
/*
    const api = axios.create({
        baseURL: BASE_URL_API,
        headers: {
            'Accept': 'application/json'
        }
    })

    //interceptor
    api.interceptors.response.use(
        (response) => {
            return response;
        },
        (error) =>{
            //error 401 (auth)
            if(error.response?.status === 401){
                localStorage.removeItem("access_token");
                location.href = "/auth/login"
            }

            return Promise.reject(error);
        }
    )
    return api;
}*/