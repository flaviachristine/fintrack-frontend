// 1. IMPORTS
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Link, useNavigate } from 'react-router';
import { useAuth } from '../contexts/AuthContext';
import { isAxiosError } from 'axios';


const loginSchema = z.object({
    name: z.string().min(1, 'Nome é obrigatório'),
    email: z.email('Email é obrigatório'),
    password: z.string().min(6, 'A senha deve ter pelo menos 6 caracteres')
});

type RegisterForm = z.infer<typeof loginSchema>;

export function RegisterPage() {
  const navigate = useNavigate();
  const [erroDoCadastro, setErroDoCadastro] = useState<string | null>(null);
  const { register: registerUser } = useAuth();
  const { register, handleSubmit, formState: {errors, isSubmitting} } = useForm<RegisterForm>({
    resolver: zodResolver(loginSchema)
  });

  async function onSubmit(data: RegisterForm) {
    setErroDoCadastro(null); // limpa o erro anterior
    try{
        await registerUser(data.name, data.email, data.password);
        navigate('/transactions');
    }
    catch(error){
        if(isAxiosError(error)){
            setErroDoCadastro(error.response?.data?.message ?? "Não foi possivel criar a conta");
        } else{
            setErroDoCadastro("Erro inesperado, tente novamente")
        }
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
        <label>Nome</label>
        <input type="text" {...register('name')} className='border-solid p-2'/>
        {errors.email && <p>{errors.email.message}</p>}
        <br></br>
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
        {erroDoCadastro && <p>{erroDoCadastro}</p>}
        <br></br>
        <br></br>
        <button type='submit' disabled={isSubmitting} className='border-solid p-2 bg-red'>Criar Conta</button>
        <br></br>
        <br></br>
        <Link to="/login">Já possui uma conta? Entrar</Link>
    </form>
  );
}