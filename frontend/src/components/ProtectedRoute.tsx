import { Navigate, Outlet } from "react-router";
import { useAuth } from "../contexts/AuthContext";

// verifica se o usuário está autenticado antes de renderizar a rota
export function ProtectedRoute() {
    
    const { isAuthenticated } = useAuth();
    // se o usuário estiver autenticado, renderiza o componente, caso contrário, redireciona para a página de login
    return isAuthenticated ? <Outlet /> : <Navigate to="/login" />;

}