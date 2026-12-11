import { useEffect } from 'react';
import { api } from './api/client';
import type { AuthResponse } from './types';

function App() {
  useEffect(() => {
    api.post<AuthResponse>('/api/auth/login', {
      email: 'flavia@email.com',
      password: '123456',
    })
      .then((res) => console.log('Token:', res.data.token))
      .catch((err) => console.error('Erro:', err));
  }, []);

  return <h1 className="text-2xl font-bold p-8">FinTrack</h1>;
}

export default App;