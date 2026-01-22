import * as React from 'react';
import { useState } from 'react';
import { useBlogs, useBlog } from './hooks/useBlogs';
import { Blog } from './types/blog';
import { format } from 'date-fns';
import { Search, Plus, Share2, ThumbsUp, MessageSquare, ChevronRight, Menu, PenSquare } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { CreateBlogModal } from './components/CreateBlogModal';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

function App() {
    const [selectedBlogId, setSelectedBlogId] = useState<number | null>(1);
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

    const { data: blogs, isLoading: blogsLoading, error: blogsError } = useBlogs();
    const { data: selectedBlog, isLoading: blogLoading } = useBlog(selectedBlogId);

    return (
        <div className="min-h-screen bg-[#F8F9FB] text-slate-900 font-sans">
            {/* Header */}
            <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="bg-indigo-600 p-1.5 rounded-lg text-white">
                            <Plus className="w-5 h-5 rotate-45" />
                        </div>
                        <span className="font-bold text-xl tracking-tight">CA MONK</span>
                    </div>
                    <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
                        <a href="#" className="hover:text-indigo-600 transition-colors">Tools</a>
                        <a href="#" className="hover:text-indigo-600 transition-colors">Practice</a>
                        <a href="#" className="hover:text-indigo-600 transition-colors">Events</a>
                        <a href="#" className="hover:text-indigo-600 transition-colors">Job Board</a>
                        <a href="#" className="hover:text-indigo-600 transition-colors">Points</a>
                    </nav>
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => setIsCreateModalOpen(true)}
                            className="flex items-center gap-2 text-indigo-600 bg-indigo-50 px-4 py-2 rounded-full text-sm font-semibold hover:bg-indigo-100 transition-colors"
                        >
                            <PenSquare className="w-4 h-4" />
                            Create Post
                        </button>
                        <button className="bg-indigo-600 text-white px-6 py-2 rounded-full text-sm font-semibold hover:bg-indigo-700 transition-colors">
                            Profile
                        </button>
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto flex flex-col items-center py-10 px-4">
                <h1 className="text-4xl font-extrabold mb-4">CA Monk Blog</h1>
                <p className="text-slate-500 mb-12 text-center max-w-2xl">
                    Stay updated with the latest trends in finance, accounting, and career growth
                </p>

                <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    {/* Left Panel: Blog List */}
                    <div className="lg:col-span-4 flex flex-col gap-6">
                        <div className="flex items-center justify-between px-2">
                            <h2 className="text-lg font-bold">Latest Articles</h2>
                            <button
                                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                                className="lg:hidden p-2 rounded-md hover:bg-slate-100"
                            >
                                <Menu className="w-5 h-5" />
                            </button>
                        </div>

                        <div className={cn(
                            "flex flex-col gap-4 transition-all duration-300",
                            !isSidebarOpen && "hidden lg:flex"
                        )}>
                            {blogsLoading ? (
                                Array(3).fill(0).map((_, i) => (
                                    <div key={i} className="animate-pulse bg-white p-4 rounded-xl border border-slate-200 h-32" />
                                ))
                            ) : blogsError ? (
                                <div className="text-red-500 p-4 bg-red-50 rounded-lg">Error loading blogs</div>
                            ) : (
                                blogs?.map((blog: Blog) => (
                                    <div
                                        key={blog.id}
                                        onClick={() => setSelectedBlogId(blog.id)}
                                        className={cn(
                                            "p-5 rounded-xl border transition-all cursor-pointer group hover:border-indigo-300 hover:shadow-md",
                                            selectedBlogId === blog.id ? "bg-white border-indigo-600 shadow-sm" : "bg-white border-slate-200"
                                        )}
                                    >
                                        <div className="flex items-center gap-2 mb-3">
                                            <div className="flex gap-1.5">
                                                {blog.category.map((cat, i) => (
                                                    <span key={i} className="text-[10px] font-bold tracking-wider text-indigo-600 uppercase">
                                                        {cat}
                                                    </span>
                                                ))}
                                            </div>
                                            <span className="text-[10px] text-slate-400 ml-auto">
                                                {format(new Date(blog.date), 'd MMM, yyyy')}
                                            </span>
                                        </div>
                                        <h3 className="font-bold text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors truncate">
                                            {blog.title}
                                        </h3>
                                        <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                                            {blog.description}
                                        </p>
                                        <div className="mt-4 flex items-center gap-2">
                                            <span className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-600 font-medium">
                                                Featured
                                            </span>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>

                    {/* Right Panel: Detail View */}
                    <div className="lg:col-span-8">
                        {blogLoading ? (
                            <div className="animate-pulse bg-white rounded-2xl border border-slate-200 h-[600px]" />
                        ) : selectedBlog ? (
                            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
                                <div className="aspect-video w-full overflow-hidden">
                                    <img
                                        src={selectedBlog.coverImage}
                                        alt={selectedBlog.title}
                                        className="w-full h-full object-cover"
                                    />
                                </div>

                                <div className="p-8 md:p-12">
                                    <div className="flex flex-wrap items-center gap-4 mb-8">
                                        <span className="text-indigo-600 font-bold text-sm uppercase tracking-widest bg-indigo-50 px-3 py-1 rounded">
                                            {selectedBlog.category.join(' & ')}
                                        </span>
                                        <span className="text-slate-400 text-sm italic">5 min read</span>
                                    </div>

                                    <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-8 leading-tight">
                                        {selectedBlog.title}
                                    </h1>

                                    <button className="flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-lg font-bold text-sm hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 mb-10">
                                        <Share2 className="w-4 h-4" />
                                        Share Article
                                    </button>

                                    <div className="grid grid-cols-3 gap-0 border border-slate-100 rounded-xl mb-12 bg-slate-50">
                                        <div className="p-6 border-r border-slate-100 text-center">
                                            <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest mb-1">Category</p>
                                            <p className="text-sm font-bold">{selectedBlog.category.join(' & ')}</p>
                                        </div>
                                        <div className="p-6 border-r border-slate-100 text-center">
                                            <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest mb-1">Read Time</p>
                                            <p className="text-sm font-bold">5 Mins</p>
                                        </div>
                                        <div className="p-6 text-center">
                                            <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest mb-1">Date</p>
                                            <p className="text-sm font-bold">{format(new Date(selectedBlog.date), 'MMM d, yyyy')}</p>
                                        </div>
                                    </div>

                                    <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed space-y-6">
                                        {selectedBlog.content.split('\n').map((para, i) => (
                                            <p key={i}>{para}</p>
                                        ))}

                                        <blockquote className="border-l-4 border-indigo-600 bg-indigo-50 p-6 italic rounded-r-lg font-medium text-slate-700">
                                            "The accountant of the future will be a data scientist, a storyteller, and a strategic partner, all rolled into one."
                                        </blockquote>
                                    </div>

                                    <div className="mt-16 pt-10 border-t border-slate-100 flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-slate-200 overflow-hidden">
                                                <img src="https://i.pravatar.cc/150?u=arjun" alt="Arjun Mehta" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold text-slate-900">Written by Arjun Mehta</p>
                                                <p className="text-[10px] text-slate-500">Senior Financial Analyst</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-4 text-slate-400">
                                            <button className="hover:text-indigo-600"><ThumbsUp className="w-5 h-5" /></button>
                                            <button className="hover:text-indigo-600"><MessageSquare className="w-5 h-5" /></button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="flex flex-col items-center justify-center h-[400px] text-slate-400 bg-white rounded-2xl border border-dashed border-slate-200">
                                <p>Select an article to read</p>
                            </div>
                        )}
                    </div>
                </div>
            </main>

            <footer className="bg-[#0F172A] text-slate-400 py-16 px-4">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                        <div className="md:col-span-1">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="bg-indigo-600 p-1.5 rounded-lg text-white">
                                    <Plus className="w-5 h-5 rotate-45" />
                                </div>
                                <span className="font-bold text-xl text-white tracking-tight uppercase">CA MONK</span>
                            </div>
                            <p className="text-sm leading-relaxed">
                                Empowering the next generation of financial leaders with tools, community, and knowledge.
                            </p>
                        </div>
                        <div>
                            <h4 className="text-white font-bold mb-6 uppercase text-xs tracking-widest">Resources</h4>
                            <ul className="space-y-3 text-sm">
                                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Webinars</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Case Studies</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-white font-bold mb-6 uppercase text-xs tracking-widest">Platform</h4>
                            <ul className="space-y-3 text-sm">
                                <li><a href="#" className="hover:text-white transition-colors">Job Board</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Practice Tests</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Mentorship</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-white font-bold mb-6 uppercase text-xs tracking-widest">Connect</h4>
                            <ul className="space-y-3 text-sm">
                                <li><a href="#" className="hover:text-white transition-colors">LinkedIn</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Twitter</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Instagram</a></li>
                            </ul>
                        </div>
                    </div>
                    <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between gap-4 text-xs font-medium">
                        <p>© 2024 CA Monk. All rights reserved.</p>
                        <div className="flex gap-6">
                            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                        </div>
                    </div>
                </div>
            </footer>

            <CreateBlogModal
                isOpen={isCreateModalOpen}
                onClose={() => setIsCreateModalOpen(false)}
            />
        </div>
    );
}

export default App;
