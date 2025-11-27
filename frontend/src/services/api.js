import axios from 'axios';

const api = axios.create({
    baseURL: '/api',
});

export const fetchProducts = async (page = 1, limit = 20, filters = {}) => {
    const params = {
        page,
        limit,
        ...filters,
    };
    const response = await api.get('/products', { params });
    return response.data;
};

export default api;
