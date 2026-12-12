import { createContext, createElement, useState, useContext } from "react";
import type { ReactNode } from "react";
import { api } from "../api/client";
import type { AuthResponse, AuthUser } from "../types";   // ★ NOVO: importa o AuthUser



// contexto de autenticação
type AuthContextType = {
    user: AuthUser | null;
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
    const [user, setUser] = useState<AuthUser | null>(() => {
        const saved = localStorage.getItem('user');
        return saved ? JSON.parse(saved) : null;
    });

    // função para salvar o token no localStorage e atualizar o estado
    function saveAuth(data: AuthResponse) {
        localStorage.setItem("token", data.token);
        setToken(data.token);

        const newUser: AuthUser = {name: data.name, email: data.email};

        localStorage.setItem("user", JSON.stringify(newUser));
        setUser(newUser);
    }

    // função para realizar login, registrando o token retornado pela API
    async function login(email: string, password: string) {
        const {data} = await api.post<AuthResponse>("/api/auth/login", { email, password });
        saveAuth(data);
    }

    // função para realizar cadastro, registrando o token retornado pela API
    async function register(name: string, email: string, password: string) {
        const {data} = await api.post<AuthResponse>("/api/auth/register", { name, email, password });
        saveAuth(data);
    }

    // função para realizar logout
    function logout() {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setToken(null);
        setUser(null);
    }
        return createElement(
                AuthContext.Provider,
                { value: { user, token, isAuthenticated: !!token, login, register, logout } },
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


