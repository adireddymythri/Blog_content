import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { blogApi } from '../api/blogApi';
import { CreateBlogInput } from '../types/blog';

export const useBlogs = () => {
    return useQuery({
        queryKey: ['blogs'],
        queryFn: blogApi.getAllBlogs,
    });
};

export const useBlog = (id: number | null) => {
    return useQuery({
        queryKey: ['blogs', id],
        queryFn: () => (id ? blogApi.getBlogById(id) : Promise.reject('No ID')),
        enabled: !!id,
    });
};

export const useCreateBlog = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (newBlog: CreateBlogInput) => blogApi.createBlog(newBlog),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['blogs'] });
        },
    });
};
