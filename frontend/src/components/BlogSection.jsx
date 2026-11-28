import React from 'react';
import { ArrowUpRight, Calendar, User } from 'lucide-react';

export default function BlogSection() {
  const blogs = [
    {
      id: 1,
      category: 'Health',
      author: 'Admin',
      date: '11 March 2025',
      title: 'Explore Expert Health Tips and Wellness Insights for a Better Life',
      img: '/assets/img/blog-1.jpg',
    },
    {
      id: 2,
      category: 'Health',
      author: 'Admin',
      date: '11 March 2025',
      title: 'Experimental cancer vaccine both treats and prevents disease recurrence',
      img: '/assets/img/blog-2.jpg',
    },
  ];

  return (
    <section id="blog" className="py-20 lg:py-28 bg-[#F8FAFC] relative overflow-hidden">
      {/* Decorative Vector */}
      <img
        src="/assets/img/blogs-2-vector.svg"
        alt=""
        className="absolute bottom-10 right-10 w-36 h-36 opacity-15 pointer-events-none"
      />

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Heading with View All Button */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div>
            <div className="inline-flex items-center gap-2 mb-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#0D6DFD]" />
              <span className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-[#0D6DFD]">
                LATEST BLOG
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-[#041C33] leading-tight">
              Latest Tips for a Healthier Life
            </h2>
          </div>

          <a
            href="#blog"
            className="inline-flex items-center gap-2 bg-[#0D6DFD] hover:bg-[#041C33] text-white px-6 py-3.5 rounded text-xs sm:text-sm font-bold tracking-wider uppercase transition-all shadow-md group flex-shrink-0"
          >
            <span>VIEW ALL BLOG</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* Blog Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {blogs.map((blog) => (
            <div
              key={blog.id}
              className="group bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-2xl transition-all duration-300 flex flex-col"
            >
              {/* Blog Image */}
              <div className="relative overflow-hidden aspect-[16/9] bg-slate-100">
                <img
                  src={blog.img}
                  alt={blog.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <span className="absolute top-4 left-4 bg-[#0D6DFD] text-white text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded shadow-md">
                  {blog.category}
                </span>
              </div>

              {/* Blog Content */}
              <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-4 text-xs font-semibold text-slate-400 mb-3">
                    <span className="flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-[#0D6DFD]" />
                      By {blog.author}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#0D6DFD]" />
                      {blog.date}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-[#041C33] group-hover:text-[#0D6DFD] transition-colors leading-snug mb-4">
                    {blog.title}
                  </h3>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#041C33] group-hover:text-[#0D6DFD] transition-colors">
                  <span>READ MORE</span>
                  <div className="w-8 h-8 rounded-full bg-slate-50 group-hover:bg-[#0D6DFD] group-hover:text-white flex items-center justify-center transition-colors">
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
