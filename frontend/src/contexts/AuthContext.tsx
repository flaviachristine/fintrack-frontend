import { createContext, createElement, useState, useContext } from "react";
import type { ReactNode } from "react";
import { api } from "../api/client";
import type { AuthResponse } from "../types";

// contexto de autenticação
type AuthContextType = {
    token: string | null;
    isAuthenticated: boolean;
    login: (email: string, password: string) => Promise<void>;
    register: (name: string, email: string, password: string) => Promise<void>;
    logout: () => void;
};

// cria o contexto
const AuthContext = createContext<AuthContextType | null>(null);

//provider envolve o app e disponibiliza o contexto para todos os componentes filhos
export function AuthProvider({ children }: { children: ReactNode }) {
    
    const [token, setToken] = useState<string | null>(() => localStorage.getItem("token"));

    // função para salvar o token no localStorage e atualizar o estado
    function saveToken(newToken: string) {
        localStorage.setItem("token", newToken);
        setToken(newToken);
    }

    // função para realizar login, registrando o token retornado pela API
    async function login(email: string, password: string) {
        const {data} = await api.post<AuthResponse>("/api/auth/login", { email, password });
        saveToken(data.token);
    }

    // função para realizar cadastro, registrando o token retornado pela API
    async function register(name: string, email: string, password: string) {
        const {data} = await api.post<AuthResponse>("/api/auth/register", { name, email, password });
        saveToken(data.token);
    }

    // função para realizar logout
    function logout() {
        localStorage.removeItem("token");
        setToken(null);
    }
        return createElement(
                AuthContext.Provider,
                { value: { token, isAuthenticated: !!token, login, register, logout } },
                children
        );
}
    // Hook para acessar o contexto de autenticação
    export function useAuth() {
        const context = useContext(AuthContext);
        if (!context) {
            throw new Error("useAuth deve ser usado dentro do AuthProvider");
        }   

        return context;
    }

