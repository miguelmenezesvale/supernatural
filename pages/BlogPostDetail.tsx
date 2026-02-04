
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { MOCK_BLOG_POSTS } from '../constants';
import Newsletter from '../components/Newsletter';

const BlogPostDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const post = MOCK_BLOG_POSTS.find(p => p.id === id) || MOCK_BLOG_POSTS[0];

  return (
    <main>
      <header className="py-24 px-6 text-center max-w-4xl mx-auto">
        <span className="text-primary font-bold uppercase tracking-[0.3em] text-[10px] mb-6 block">{post.category} • {post.readTime}</span>
        <h1 className="serif-heading text-5xl md:text-7xl mb-10 leading-tight italic">{post.title}</h1>
        <div className="flex items-center justify-center gap-4 text-xs font-bold uppercase tracking-widest opacity-40">
          <span>Por {post.author}</span>
          <span>•</span>
          <span>{post.date}</span>
        </div>
      </header>

      <div className="max-w-[1200px] mx-auto px-6 mb-24 aspect-[21/9] rounded-3xl overflow-hidden shadow-2xl">
        <img className="w-full h-full object-cover" src={post.image} alt={post.title} />
      </div>

      <article className="max-w-[800px] mx-auto px-6 mb-32">
        <div className="body-sans text-xl leading-relaxed opacity-80 space-y-10 first-letter:text-7xl first-letter:font-serif first-letter:text-primary first-letter:mr-3 first-letter:float-left">
          <p>{post.excerpt}</p>
          <p>A sabedoria ancestral das ervas tem sido negligenciada nas últimas décadas pela promessa da gratificação instantânea. No entanto, o corpo humano não foi desenhado para a pressa constante. É no silêncio dos rituais botânicos que encontramos a verdadeira regulação.</p>
          <blockquote className="border-l-4 border-primary pl-8 py-2 italic text-3xl font-serif text-primary-dark">
            "A natureza não tem pressa, e no entanto tudo é realizado."
          </blockquote>
          <p>Ao integrarmos o óleo de magnésio ou as adaptogénias na nossa rotina, não estamos apenas a suplementar; estamos a informar o nosso sistema nervoso de que o ambiente é seguro e próspero.</p>
        </div>
      </article>

      <section className="bg-sand dark:bg-white/5 py-24 px-6 lg:px-20">
        <div className="max-w-[1440px] mx-auto">
          <div className="flex justify-between items-center mb-12">
            <h3 className="serif-heading text-3xl">Continuar a ler</h3>
            <Link to="/blog" className="text-xs font-bold uppercase border-b-2 border-primary pb-1">Ver Diário</Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {MOCK_BLOG_POSTS.slice(0, 2).map(p => (
              <Link key={p.id} to={`/blog/${p.id}`} className="group flex gap-8 items-center">
                <div className="size-32 rounded-2xl overflow-hidden shrink-0 bg-sage">
                  <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase text-primary mb-2 block">{p.category}</span>
                  <h4 className="serif-heading text-xl group-hover:text-primary transition-colors">{p.title}</h4>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <Newsletter />
    </main>
  );
};

export default BlogPostDetail;
