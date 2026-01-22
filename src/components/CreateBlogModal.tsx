import * as React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { X, Loader2 } from 'lucide-react';
import { useCreateBlog } from '../hooks/useBlogs';

const blogSchema = z.object({
    title: z.string().min(5, "Title must be at least 5 characters"),
    description: z.string().min(10, "Description must be at least 10 characters"),
    content: z.string().min(20, "Content must be at least 20 characters"),
    coverImage: z.string().url("Must be a valid URL"),
    category: z.string().transform(val => val.split(',').map(s => s.trim())),
});

type BlogFormValues = z.infer<typeof blogSchema>;

interface CreateBlogModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export const CreateBlogModal: React.FC<CreateBlogModalProps> = ({ isOpen, onClose }) => {
    const { mutate: createBlog, isPending } = useCreateBlog();

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<BlogFormValues>({
        resolver: zodResolver(blogSchema),
        defaultValues: {
            category: [] as any,
        }
    });

    const onSubmit = (data: BlogFormValues) => {
        createBlog(data as any, {
            onSuccess: () => {
                reset();
                onClose();
            }
        });
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
            <div className="bg-white rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-200">
                <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                    <h2 className="text-xl font-bold text-slate-900">Create New Blog</h2>
                    <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                        <X className="w-5 h-5 text-slate-500" />
                    </button>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-700">Title</label>
                        <input
                            {...register('title')}
                            className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                            placeholder="e.g. Future of Fintech"
                        />
                        {errors.title && <p className="text-xs text-red-500">{errors.title.message}</p>}
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-700">Categories (comma separated)</label>
                        <input
                            {...register('category')}
                            className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                            placeholder="e.g. FINANCE, TECH"
                        />
                        {errors.category && <p className="text-xs text-red-500">{errors.category.message}</p>}
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-700">Description</label>
                        <input
                            {...register('description')}
                            className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                            placeholder="Brief summary of the blog"
                        />
                        {errors.description && <p className="text-xs text-red-500">{errors.description.message}</p>}
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-700">Cover Image URL</label>
                        <input
                            {...register('coverImage')}
                            className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                            placeholder="https://images.pexels.com/..."
                        />
                        {errors.coverImage && <p className="text-xs text-red-500">{errors.coverImage.message}</p>}
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-700">Content</label>
                        <textarea
                            {...register('content')}
                            rows={6}
                            className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all resize-none"
                            placeholder="Full blog content..."
                        />
                        {errors.content && <p className="text-xs text-red-500">{errors.content.message}</p>}
                    </div>

                    <div className="pt-4 flex gap-4">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 px-6 py-3 rounded-lg font-bold text-sm border border-slate-200 hover:bg-slate-50 transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={isPending}
                            className="flex-1 bg-indigo-600 text-white px-6 py-3 rounded-lg font-bold text-sm hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 flex items-center justify-center gap-2"
                        >
                            {isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                            Create Blog
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};
