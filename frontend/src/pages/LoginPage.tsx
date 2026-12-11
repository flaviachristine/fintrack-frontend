// 1. IMPORTS
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Link, useNavigate } from 'react-router';
import { useAuth } from '../contexts/AuthContext';


const loginSchema = z.object({
    email: z.email('Email é obrigatório'),
    password: z.string().min(1, 'Senha é obrigatória')
});

type LoginForm = z.infer<typeof loginSchema>;

export function LoginPage() {
  const auth = useAuth();
  const login = auth.login;
  const navigate = useNavigate();
  const [erroDoLogin, setErroDoLogin] = useState<string | null>(null);
  const { register, handleSubmit, formState: {errors, isSubmitting} } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema)
  });

  async function onSubmit(data: LoginForm) {
    setErroDoLogin(null); // limpa o erro anterior
    try{
        await login(data.email, data.password);
        navigate('/transactions');
    }
    catch{
        setErroDoLogin("Email ou senha inválidos")
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
        <br></br>
        <label>Email</label>
        <br></br>
        <br></br>
        <input type="text" {...register('email')} className='border-solid p-2'/>
        {errors.email && <p>{errors.email.message}</p>}
        <br></br>
        <br></br>
        <label>Senha</label>
        <br></br>
        <br></br>
        <input type="password" {...register('password')} className='border-solid p-2'/>
        {errors.password && <p>{errors.password.message}</p>}
        {erroDoLogin && <p>{erroDoLogin}</p>}
        <br></br>
        <br></br>
        <button type='submit' disabled={isSubmitting} className='border-solid p-2 bg-red'>Entrar</button>
        <br></br>
        <br></br>
        <Link to="/register">Não tem conta? Cadastre-se</Link>
    </form>
  );
}