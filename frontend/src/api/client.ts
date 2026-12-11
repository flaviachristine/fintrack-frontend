// lógica de negocio para a comunicação com a API
import axios from "axios";
// Criação de uma instância do Axios com a URL base da API
export const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
});
// Interceptor para adicionar o token de autenticação em todas as requisições
api.interceptors.request.use((config) => {
    // Recupera o token do localStorage e adiciona no cabeçalho Authorization
    const token = localStorage.getItem("token");
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }  
    return config;
});
// Interceptor para lidar com respostas de erro da API
api.interceptors.response.use(
    (response) => response,
    (error) => { 
        const isAuthRoute = error.config?.url?.includes("/api/auth");

        if (error.response?.status === 401 && !isAuthRoute) {
            localStorage.removeItem("token");
            window.location.href = "/login";
        }
        return Promise.reject(error);
    }
);

