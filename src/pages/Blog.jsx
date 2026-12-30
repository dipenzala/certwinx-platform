import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft } from 'lucide-react';
import { BLOG_POSTS } from '../data/content';

export default function Blog() {
  const { slug } = useParams();

  if (slug) {
    const post = BLOG_POSTS.find((b) => b.slug === slug);
    if (!post) {
      return (
        <div className="min-h-screen bg-[#030712] text-ice pt-36 pb-20 text-center px-6">
          <h1 className="font-display text-3xl font-bold">Article not found</h1>
          <Link to="/blog" className="inline-block mt-6 px-6 py-3 rounded-full bg-brand-gradient text-white text-sm font-semibold">All Insights</Link>
        </div>
      );
    }
    return (
      <article className="min-h-screen bg-[#030712] text-ice pt-28 sm:pt-32 pb-20">
        <Helmet>
          <title>{post.title} — CertWinX Insights</title>
          <meta name="description" content={post.excerpt} />
        </Helmet>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-6">
          <Link to="/blog" className="inline-flex items-center gap-1.5 text-xs text-cyanx hover:underline">
            <ArrowLeft size={14} /> All Insights
          </Link>
          <p className="font-mono-tech text-[10px] uppercase tracking-widest text-cyanx">
            {post.category} · {post.readTime} · {post.author}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-ice leading-tight">{post.title}</h1>
          <p className="text-base text-silver leading-relaxed">{post.excerpt}</p>
          <div className="space-y-6 pt-4 border-t border-white/10">
            {post.sections.map((s) => (
              <section key={s.heading}>
                <h2 className="font-display text-xl font-bold text-ice mb-2">{s.heading}</h2>
                <p className="text-sm text-silver leading-relaxed">{s.body}</p>
              </section>
            ))}
          </div>
        </div>
      </article>
    );
  }

  return (
    <div className="min-h-screen bg-[#030712] text-ice pt-28 sm:pt-32 pb-20">
      <Helmet>
        <title>Insights & Engineering Notes — CertWinX</title>
        <meta name="description" content="Practical guides on AI agents, interactive 3D websites, mobile apps, CRM software, and digital growth." />
      </Helmet>
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div>
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-cyanx">// Insights</span>
          <h1 className="font-display text-display-lg font-bold text-ice mt-2.5">Engineering Notes & Guides</h1>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {BLOG_POSTS.map((p) => (
            <Link key={p.slug} to={`/blog/${p.slug}`} className="rounded-3xl surface-metallic p-6 hover:border-cyanx/40 transition-colors flex flex-col justify-between">
              <div>
                <p className="font-mono-tech text-[10px] uppercase text-cyanx">{p.category} · {p.readTime}</p>
                <h2 className="font-display text-lg font-bold text-ice mt-2">{p.title}</h2>
                <p className="text-xs text-slatex mt-2.5 leading-relaxed">{p.excerpt}</p>
              </div>
              <span className="mt-5 text-xs font-semibold text-cyanx-soft">Read article →</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
