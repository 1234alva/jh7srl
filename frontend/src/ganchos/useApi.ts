import { useState, useCallback } from 'react';
import api from '../api';
import { AxiosRequestConfig, AxiosResponse } from 'axios';

export const useApi = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const request = useCallback(
    async (config: AxiosRequestConfig): Promise<any> => {
      setLoading(true);
      setError('');

      try {
        const response: AxiosResponse = await api(config);
        return response.data;
      } catch (err: any) {
        const status = err.response?.status;
        if (status === 401) {
          setError("Usuario o contraseña incorrectos");
        } else if (status === 403) {
          setError("No tienes permisos");
        } else {
          setError("Error del servidor");
        }
        throw err;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  return { loading, error, request };
};
