import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Link, useNavigate } from 'react-router';
import { useAuth } from '../contexts/AuthContext';
import { ChartColumn} from "lucide-react"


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
    setErroDoLogin(null);
    try{
        await login(data.email, data.password);
        navigate('/dashboard');
    }
    catch{
        setErroDoLogin("Email ou senha inválidos")
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="min-h-screen w-full flex flex-col items-center justify-center bg-[#f7f9f8] bg-[radial-gradient(ellipse_at_top_left,#b4fde6_0%,transparent_45%),radial-gradient(ellipse_at_bottom_right,#b4fde6_0%,transparent_50%)]">
        
        <div className="flex items-center gap-2 mb-6">
            <div className="bg-[#059669] p-2 rounded-xl">
                <ChartColumn size={20} color="white"/>
            </div>
            <h1 className="text-3xl font-bold mt-1.5 text-black">FinTrack</h1>
        </div>

        <div className='bg-white w-full max-w-sm p-8 rounded-2xl shadow-xl flex flex-col'> 
          
        <h2 className='text-xl font-semibold text-center text-[#111827]'>Bem-vindo de volta!</h2>
        <p className='text-sm text-[#94A3B8] text-center mt-1 mb-6'>Acesse para cuidar das suas finanças</p>
   
        <div className="flex flex-col gap-2 mb-4">
          <label className="text-sm font-medium text-[#31415E]">
            E-mail
          </label>

          <input
            type="email"
            placeholder="voce@email.com"
            {...register('email')}
            className="w-full border border-[#E2E8F0] rounded-md px-3 py-2.5 text-xs outline-none focus:border-[#059669] transition-colors"
          />

          {errors.email && (
            <p className="text-xs text-red-500">
              {errors.email.message}
            </p>
          )}
        </div>

         <div className="flex flex-col gap-2 mb-5">
          <label className="text-sm font-medium text-[#31415E]">
            Senha
          </label>

          <input
            type="password"
            placeholder="Mínimo de 6 caracteres"
            {...register('password')}
            className="w-full border border-[#E2E8F0] rounded-md px-3 py-2.5 text-xs outline-none focus:border-[#059669] transition-colors"
          />

          {errors.password && (
            <p className="text-xs text-red-500">
              {errors.password.message}
            </p>
          )}
        </div>

        {erroDoLogin && (
          <p className="text-xs text-red-500 text-center mb-3">
            {erroDoLogin}
          </p>
        )}

        <button type='submit' disabled={isSubmitting} className="w-full bg-[#059669] hover:bg-[#047857] disabled:opacity-50 text-white text-xs font-semibold py-3 rounded-md cursor-pointer transition-colors">{isSubmitting ? 'Entrando...' : 'Entrar'}</button>
        
        <p className="text-sm text-center text-[#64748B] mt-5">
          Não tem conta?{' '}
          <Link
            to="/register"
            className="text-[#059669] font-semibold hover:underline"
          >
            Cadastre-se
          </Link>
        </p>
        </div>
        <p className="text-[14px] text-[#94A3B8] mt-5">
        Suas finanças, simples e organizadas.
      </p>
      </div>
    </form>
    
  );
}