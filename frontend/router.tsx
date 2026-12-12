import { createBrowserRouter } from "react-router";
import { LoginPage } from "../frontend/src/pages/LoginPage"
import { RegisterPage } from "../frontend/src/pages/RegisterPage"
import { ProtectedRoute } from "../frontend/src/components/ProtectedRoute"
import { AppLayout } from "../frontend/src/components/AppLayout"
import { Navigate } from 'react-router';
import { CategoriesPage } from "./src/pages/CategoriesPage";
import { TransactionsPage } from "./src/pages/TransactionsPage";

export const router = createBrowserRouter([
  { 
    path: '/login', 
    element: <LoginPage />, 
    errorElement: <p>Erro</p> },
  { 
    path: '/register', 
    element: <RegisterPage />, 
    errorElement: <p>Erro</p> },
  {
    element: <ProtectedRoute />,
    errorElement: <p>Erro</p>,
    children: [
      {
        element: <AppLayout />,
        children: [
          { 
            path: '/', 
            element: <Navigate to="/dashboard" replace /> },
          { 
            path: '/dashboard', 
            element: <h1>Dashboard</h1> 
          },
          { 
            path: '/transactions', 
            element: <TransactionsPage/>
          },
          { 
            path: '/categories', 
            element: <CategoriesPage/>
          },
          
        ],
      },
    ],
  },
  { 
    path: '*', 
    element: <p>Erro</p> },
]);