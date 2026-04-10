import { useApi } from './useApi';

export const useAuth = () => {
  const { loading, error, request } = useApi();

  const login = async (email: string, password: string) => {
    const data = await request({
      url: '/auth/login',
      method: 'POST',
      data: { email, password },
    });

    
    localStorage.setItem('token', data.access_token);

    return data.user;
  };

  return { login, loading, error };
};
