import React from 'react';
import { PortfolioData } from '@/types/portfolio';
import { Plus, Trash2 } from 'lucide-react';

export default function BlogsForm({ data, onUpdate }: { data: Partial<PortfolioData>; onUpdate: (data: Partial<PortfolioData>) => void }) {
  const blogs = data.blogs || [];

  const addBlog = () => {
    onUpdate({
      blogs: [...blogs, { title: '', content: '', date: new Date().toISOString().split('T')[0] }],
    });
  };

  const removeBlog = (index: number) => {
    onUpdate({ blogs: blogs.filter((_, i) => i !== index) });
  };

  const updateBlog = (index: number, field: string, value: string) => {
    const newBlogs = [...blogs];
    newBlogs[index] = { ...newBlogs[index], [field]: value };
    onUpdate({ blogs: newBlogs });
  };

  return (
    <div className="bg-[#1a1f2e] rounded-lg p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-white">Blog Posts</h2>
        <button onClick={addBlog} className="flex items-center gap-2 px-4 py-2 bg-teal-600 hover:bg-teal-700 rounded-lg text-white transition-colors">
          <Plus size={18} />Add Blog Post
        </button>
      </div>

      {blogs.length === 0 ? (
        <p className="text-gray-400 text-center py-8">No blog posts yet.</p>
      ) : (
        <div className="space-y-4">
          {blogs.map((blog, index) => (
            <div key={index} className="p-4 bg-[#0f1419] rounded-lg border border-gray-700 space-y-3">
              <div className="flex justify-between items-start">
                <h3 className="text-white font-medium">Blog {index + 1}</h3>
                <button onClick={() => removeBlog(index)} className="p-1 text-red-400 hover:text-red-300">
                  <Trash2 size={18} />
                </button>
              </div>
              <input
                type="text"
                value={blog.title}
                onChange={(e) => updateBlog(index, 'title', e.target.value)}
                className="w-full px-4 py-2 bg-[#1a1f2e] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-teal-500"
                placeholder="Blog Title"
              />
              <textarea
                value={blog.content}
                onChange={(e) => updateBlog(index, 'content', e.target.value)}
                className="w-full px-4 py-2 bg-[#1a1f2e] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-teal-500 min-h-[150px]"
                placeholder="Blog Content"
              />
              <input
                type="date"
                value={blog.date}
                onChange={(e) => updateBlog(index, 'date', e.target.value)}
                className="w-full px-4 py-2 bg-[#1a1f2e] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-teal-500"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
