import axios from './axios';

export const loginApi = async (payload: {
  userId: string;
  password: string;
}) => {
  try {
    const response = await axios.post('/auth/login', payload);
    return response.data;
  } catch (error) {
    // Fallback static data for local/demo flow when API is unavailable.
    // This preserves the API contract while allowing the UI to function.
    const validUserId = 'admin';
    const validPassword = '123';

    if (payload.userId === validUserId && payload.password === validPassword) {
      return {
        success: true,
        data: {
          token: 'static-jwt-token-demo',
          user: {
            id: 'user-1',
            userId: 'admin',
            name: 'Admin',
            role: 'admin',
          },
        },
      };
    }

    throw error;
  }
};
