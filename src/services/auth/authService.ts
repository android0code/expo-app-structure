import api from '../../api/axios';

export const loginService = async (body: any) => {
  const response = await api.post('/login', body);

  return response.data;
};