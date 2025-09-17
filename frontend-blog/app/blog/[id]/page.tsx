'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { api } from '@/lib/api';

interface Blog {
  _id: string;
  title: string;
  description: string;
  image?: string;
}

/** Normalize various API shapes to a single Blog object */
function pickBlog(payload: any): Blog | null {
  if (!payload) return null;
  // singular objects under common keys
  if (payload.blog && typeof payload.blog === 'object' && !Array.isArray(payload.blog)) return payload.blog as Blog;
  if (payload.Blog && typeof payload.Blog === 'object' && !Array.isArray(payload.Blog)) return payload.Blog as Blog;
  // your API returns { blogs: { ... } } for a single blog
  if (payload.blogs && typeof payload.blogs === 'object' && !Array.isArray(payload.blogs)) return payload.blogs as Blog;
  // lists
  if (Array.isArray(payload.blogs) && payload.blogs[0]) return payload.blogs[0] as Blog;
  if (Array.isArray(payload.Blogs) && payload.Blogs[0]) return payload.Blogs[0] as Blog;
  if (Array.isArray(payload) && payload[0]) return payload[0] as Blog;
  // nested
  if (payload.data?.blog && typeof payload.data.blog === 'object') return payload.data.blog as Blog;
  // direct object
  if (payload._id && (payload.title || payload.description)) return payload as Blog;
  return null;
}

export default function BlogDetailPage() {
  // In a CLIENT component, useParams() already returns the params object (not a Promise).
  const params = useParams();
  const id = Array.isArray(params?.id) ? params.id[0] : (params?.id as string | undefined);

  const router = useRouter();
  const [blog, setBlog] = useState<Blog | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    let mounted = true;
    (async () => {
      setLoading(true);
      try {
        const resp = await api<any>(`/blog/${id}`, { method: 'GET' });
        const b = pickBlog(resp);
        if (mounted) setBlog(b);
      } catch (e: any) {
        if (mounted) setError(e?.message || 'Failed to load blog');
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center text-neutral-400">
        Loading blog…
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center text-red-400">
        {error}
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="flex min-h-screen items-center justify-center text-neutral-400">
        Blog not found.
      </div>
    );
  }

  return (
    <main className="mx-auto max-w-3xl p-6">
      {blog.image && (
        <img
          src={blog.image}
          alt={blog.title || 'Blog image'}
          className="mb-6 h-80 w-full rounded-2xl object-cover"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).style.display = 'none';
          }}
        />
      )}
      <h1 className="mb-4 text-3xl font-bold">{blog.title || 'Untitled'}</h1>
      <p className="whitespace-pre-line text-lg leading-relaxed text-neutral-200">
        {blog.description || 'No description provided.'}
      </p>
      <div className="mt-8">
        <button
          onClick={() => router.back()}
          className="rounded-xl border border-neutral-600 px-4 py-2 text-sm hover:bg-neutral-700"
        >
          ← Back
        </button>
      </div>
    </main>
  );
}
