
import React from 'react';
import { Link } from 'react-router-dom';
import { MOCK_BLOG_POSTS } from '../constants';
import Newsletter from '../components/Newsletter';

const BlogIndex: React.FC = () => {
  const featured = MOCK_BLOG_POSTS[0];

  return (
    <main className="flex flex-col">
      <section className="relative w-full h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/30 z-10"></div>
          <img className="w-full h-full object-cover" src="https://picsum.photos/seed/bloghero/1200/800" alt="Blog" />
        </div>
        <div className="relative z-20 text-center text-white px-4 max-w-4xl">
          <span className="text-xs font-bold uppercase tracking-[0.3em] mb-4 block text-white/80">Editorial Journal</span>
          <h2 className="serif-heading text-5xl md:text-7xl mb-6 italic">O Diário Botânico</h2>
          <p className="body-sans text-lg md:text-xl font-light opacity-90 max-w-2xl mx-auto">
            Explorações sobre o bem-estar consciente, rituais ancestrais e a ciência da natureza.
          </p>
        </div>
      </section>

      <section className="py-24 px-6 lg:px-20 max-w-[1440px] mx-auto">
        {/* Featured Card */}
        <div className="mb-20">
          <Link to={`/blog/${featured.id}`} className="grid grid-cols-1 md:grid-cols-12 gap-8 h-auto md:h-[600px] group cursor-pointer">
            <div className="md:col-span-12 relative overflow-hidden rounded-xl h-full">
              <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" src={featured.image} alt={featured.title} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10"></div>
              <div className="absolute bottom-10 left-10 right-10 z-20 text-white">
                <span className="text-[10px] font-bold uppercase tracking-widest mb-3 block opacity-80">{featured.category} • {featured.readTime}</span>
                <h3 className="text-3xl md:text-4xl serif-heading mb-4 leading-tight">{featured.title}</h3>
                <p className="text-white/70 body-sans text-sm max-w-lg mb-6">{featured.excerpt}</p>
                <span className="text-xs font-bold uppercase border-b border-white pb-1">Ler Artigo</span>
              </div>
            </div>
          </Link>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
          {MOCK_BLOG_POSTS.map(post => (
            <Link key={post.id} to={`/blog/${post.id}`} className="group cursor-pointer">
              <div className="aspect-[16/10] overflow-hidden rounded-xl mb-6 bg-sand">
                <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" src={post.image} alt={post.title} />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-primary mb-3 block">{post.category}</span>
              <h4 className="serif-heading text-2xl mb-4 group-hover:text-primary transition-colors">{post.title}</h4>
              <p className="body-sans text-sm opacity-60 line-clamp-2 mb-4">{post.excerpt}</p>
              <div className="flex items-center gap-3 text-[10px] uppercase font-bold tracking-widest opacity-40">
                <span>{post.date}</span>
                <span>•</span>
                <span>{post.readTime}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <Newsletter />
    </main>
  );
};

export default BlogIndex;
