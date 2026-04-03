import axios from 'axios';

export const apiClient = (baseURL) => {
  return axios.create({
    baseURL,
    timeout: 30000,
    headers: {
      'Content-Type': 'application/json',
    },
  });
};

export const getArticles = async (apiUrl, page = 1, limit = 10) => {
  try {
    const response = await apiClient(apiUrl).get('/articles', {
      params: { page, limit },
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching articles:', error);
    throw error;
  }
};

export const getArticleById = async (apiUrl, id) => {
  try {
    const response = await apiClient(apiUrl).get(`/articles/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching article:', error);
    throw error;
  }
};

export const generateNewsletter = async (apiUrl, topics) => {
  try {
    const response = await apiClient(apiUrl).post('/generate', { topics });
    return response.data;
  } catch (error) {
    console.error('Error generating newsletter:', error);
    throw error;
  }
};
