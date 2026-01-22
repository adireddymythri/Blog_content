import axios from 'axios';
import { Blog, CreateBlogInput } from '../types/blog';

const API_URL = 'http://localhost:3001';

export const blogApi = {
    getAllBlogs: async (): Promise<Blog[]> => {
        const { data } = await axios.get(`${API_URL}/blogs`);
        return data;
    },
    getBlogById: async (id: number): Promise<Blog> => {
        const { data } = await axios.get(`${API_URL}/blogs/${id}`);
        return data;
    },
    createBlog: async (blog: CreateBlogInput): Promise<Blog> => {
        const { data } = await axios.post(`${API_URL}/blogs`, {
            ...blog,
            date: new Date().toISOString(),
        });
        return data;
    },
};
