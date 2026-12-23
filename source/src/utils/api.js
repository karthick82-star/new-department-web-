import axios from 'axios';

// Relative path — works automatically on cPanel production and via Vite proxy in dev.
const API_URL = '/api/contact.php';

export const contactAPI = {
  submit: async (data) => {
    try {
      const response = await axios.post(API_URL, data, {
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        timeout: 15000,
      });
      return response.data;
    } catch (error) {
      const serverMsg = error?.response?.data?.message;
      throw new Error(serverMsg || 'Unable to submit your message right now. Please try again or contact us by phone/email.');
    }
  },
};
