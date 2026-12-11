import { Routes, Route, Navigate } from 'react-router';
import { ProtectedRoute } from './components/ProtectedRoute';
import { LoginPage } from './pages/LoginPage';

function App() {
  return (
    <Routes>
      {/* públicas */}
      <Route path="/login" element=<LoginPage/>/>
      <Route path="/register" element={<h1>Cadastro</h1>} />

      {/* protegidas: tudo aqui dentro passa pelo ProtectedRoute */}
      <Route element={<ProtectedRoute />}>
        <Route path="/" element={<Navigate to="/transactions" replace />} />
        <Route path="/transactions" element={<h1>Transações</h1>} />
      </Route>
    </Routes>
  );
}

export default App;