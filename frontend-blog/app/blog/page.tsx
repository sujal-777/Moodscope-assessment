// 'use client';
// import { useEffect, useMemo, useState } from 'react';
// import { useRouter } from 'next/navigation';
// import { api } from '@/lib/api';
// import { clearAuth, getUser } from '@/lib/auth';
// import { User } from 'lucide-react';

// interface Blog {
//   _id: string;
//   title: string;
//   description: string;
//   image?: string;
//   user: string;
// }

// export default function BlogPage() {
//   const router = useRouter();
//   const [blogs, setBlogs] = useState<Blog[]>([]);
//   const [myBlogs, setMyBlogs] = useState<Blog[]>([]);
//   const [showAdd, setShowAdd] = useState(false);
//   const me = useMemo(() => getUser(), []);

//   useEffect(() => {
//     if (!me) {
//       router.replace('/');
//       return;
//     }
//     // all blogs
//     api<{ blogs: Blog[] }>(`/blog/`, { method: 'GET' })
//       .then((d) => setBlogs(d.blogs || []))
//       .catch(() => {});
//     // my blogs
//     api<{ blogs: Blog[] }>(`/blog/user/${me._id}`, { method: 'GET' })
//       .then((d) => setMyBlogs(d.blogs || []))
//       .catch(() => {});
//   }, [me, router]);

//   function logout() {
//     clearAuth();
//     router.replace('/');
//   }

//   return (
//     <div className="min-h-screen p-4">
//       {/* Top bar */}
//       <div className="mb-4 flex items-center justify-between rounded-2xl border border-neutral-700 bg-neutral-800/50 px-4 py-3">
//         <div className="text-lg font-semibold">Blog Dashboard</div>
//         <div className="flex items-center gap-3">
//           <div className="flex items-center gap-2 rounded-xl border border-neutral-600 bg-neutral-900 px-3 py-1.5">
//             <User size={18} />
//             <span className="text-sm">{me?.name}</span>
//           </div>
//           <button onClick={logout} className="rounded-xl border border-neutral-600 px-3 py-1.5 hover:bg-neutral-700">Logout</button>
//         </div>
//       </div>

//       {/* Shell */}
//       <div className="grid grid-cols-12 gap-4">
//         {/* Sidebar */}
//         <aside className="col-span-12 md:col-span-3 lg:col-span-3 rounded-2xl border border-neutral-700 bg-neutral-800/50 p-3">
//           <div className="mb-3 text-sm text-neutral-300">{me?.name}</div>
//           <button
//             onClick={() => setShowAdd(true)}
//             className="mb-4 w-full rounded-xl bg-white px-3 py-2 text-black hover:opacity-90"
//           >Add Blog</button>

//           <div className="rounded-xl border border-neutral-700 p-2">
//             <div className="mb-2 text-sm font-medium text-neutral-300">Your Blogs</div>
//             <ul className="space-y-2 max-h-[50vh] overflow-auto pr-1">
//               {myBlogs.length === 0 && <li className="text-sm text-neutral-500">No blogs yet.</li>}
//               {myBlogs.map((b) => (
//                 <li key={b._id} className="rounded-lg border border-neutral-700 bg-neutral-900 p-2 text-sm">
//                   <div className="font-semibold">{b.title}</div>
//                   <div className="line-clamp-2 text-neutral-400">{b.description}</div>
//                 </li>
//               ))}
//             </ul>
//           </div>
//         </aside>

//         {/* Main */}
//         <main className="col-span-12 md:col-span-9 lg:col-span-9 rounded-2xl border border-neutral-700 bg-neutral-800/50 p-4">
//           <div className="mb-3 text-neutral-300">All Blogs</div>
//           <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
//             {blogs.map((b) => (
//               <article key={b._id} className="rounded-xl border border-neutral-700 bg-neutral-900 p-3">
//                 <h3 className="mb-1 line-clamp-1 font-semibold">{b.title}</h3>
//                 <p className="line-clamp-3 text-sm text-neutral-400">{b.description}</p>
//               </article>
//             ))}
//           </div>
//         </main>
//       </div>

//       {showAdd && <AddBlogModal onClose={() => setShowAdd(false)} onCreated={(nb)=>{ setMyBlogs([nb, ...myBlogs]); setBlogs([nb, ...blogs]); }} />}
//     </div>
//   );
// }

// function AddBlogModal({ onClose, onCreated }: { onClose: ()=>void; onCreated: (b: any)=>void }) {
//   const [title, setTitle] = useState('');
//   const [description, setDescription] = useState('');
//   const [image, setImage] = useState('');
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState<string | null>(null);
//   const me = getUser();

//   async function createBlog(e: React.FormEvent) {
//     e.preventDefault();
//     if (!me) return;
//     setError(null); setLoading(true);
//     try {
//       const payload = { title, description, image, user: me._id };
//       const data = await api<{ blog: any }>(`/blog/add`, { method: 'POST', body: JSON.stringify(payload) });
//       const nb = (data as any).blog || (data as any).Blog || data; // tolerate backend casing
//       onCreated(nb);
//       onClose();
//     } catch (err: any) {
//       setError(err?.message || 'Failed to create');
//     } finally { setLoading(false); }
//   }

//   return (
//     <div className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-4">
//       <div className="w-full max-w-lg rounded-2xl border border-neutral-700 bg-neutral-800 p-4">
//         <div className="mb-3 text-lg font-semibold">Add Blog</div>
//         <form onSubmit={createBlog} className="space-y-3">
//           <div>
//             <label className="mb-1 block text-sm text-neutral-300">Title</label>
//             <input value={title} onChange={(e)=>setTitle(e.target.value)} required className="w-full rounded-xl border border-neutral-600 bg-neutral-900 px-3 py-2 outline-none focus:ring-2 focus:ring-white" />
//           </div>
//           <div>
//             <label className="mb-1 block text-sm text-neutral-300">Description</label>
//             <textarea value={description} onChange={(e)=>setDescription(e.target.value)} required className="h-28 w-full resize-none rounded-xl border border-neutral-600 bg-neutral-900 px-3 py-2 outline-none focus:ring-2 focus:ring-white" />
//           </div>
//           <div>
//             <label className="mb-1 block text-sm text-neutral-300">Image URL</label>
//             <input value={image} onChange={(e)=>setImage(e.target.value)} className="w-full rounded-xl border border-neutral-600 bg-neutral-900 px-3 py-2 outline-none focus:ring-2 focus:ring-white" />
//           </div>
//           {error && <p className="text-sm text-red-400">{error}</p>}
//           <div className="flex justify-end gap-2">
//             <button type="button" onClick={onClose} className="rounded-xl border border-neutral-600 px-3 py-2">Cancel</button>
//             <button disabled={loading} className="rounded-xl bg-white px-4 py-2 text-black disabled:opacity-70">{loading ? 'Saving…' : 'Create'}</button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// }

'use client';
import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '@/lib/api';
import { clearAuth, getUser } from '@/lib/auth';
import { User } from 'lucide-react';
import Link from 'next/link';

interface Blog {
  _id: string;
  title: string;
  description: string;
  image?: string;
  user: string;
}

/** Normalize various backend shapes to Blog[] safely */
function pickBlogsArray(payload: any): Blog[] {
  if (!payload) return [];
  // common: { blogs: [...] }
  if (Array.isArray(payload.blogs)) return payload.blogs as Blog[];
  // some: { Blog: [...] }
  if (Array.isArray(payload.Blog)) return payload.Blog as Blog[];
  // some: directly an array
  if (Array.isArray(payload)) return payload as Blog[];
  // user scoped: { user: { blogs: [...] } }
  if (Array.isArray(payload.user?.blogs)) return payload.user.blogs as Blog[];
  // nested: { data: { blogs: [...] } }
  if (Array.isArray(payload.data?.blogs)) return payload.data.blogs as Blog[];
  return [];
}

export default function BlogPage() {
  const router = useRouter();
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [myBlogs, setMyBlogs] = useState<Blog[]>([]);
  const [showAdd, setShowAdd] = useState(false);
  const me = useMemo(() => getUser(), []);

  useEffect(() => {
    if (!me) {
      router.replace('/');
      return;
    }

    // all blogs
    api<any>(`/blog/`, { method: 'GET' })
      .then((d) => setBlogs(pickBlogsArray(d)))
      .catch(() => setBlogs([]));

    // my blogs
    api<any>(`/blog/user/${me._id}`, { method: 'GET' })
      .then((d) => setMyBlogs(pickBlogsArray(d)))
      .catch(() => setMyBlogs([]));
  }, [me, router]);

  function logout() {
    clearAuth();
    router.replace('/');
  }

  return (
    <div className="min-h-screen p-4">
      {/* Top bar */}
      <div className="mb-4 flex items-center justify-between rounded-2xl border border-neutral-700 bg-neutral-800/50 px-4 py-3">
        <div className="text-lg font-semibold">Blog Dashboard</div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 rounded-xl border border-neutral-600 bg-neutral-900 px-3 py-1.5">
            <User size={18} />
            <span className="text-sm">{me?.name}</span>
          </div>
          <button
            onClick={logout}
            className="rounded-xl border border-neutral-600 px-3 py-1.5 hover:bg-neutral-700"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Shell */}
      <div className="grid grid-cols-12 gap-4">
        {/* Sidebar */}
        <aside className="col-span-12 md:col-span-3 lg:col-span-3 rounded-2xl border border-neutral-700 bg-neutral-800/50 p-3">
          <div className="mb-3 text-sm text-neutral-300">{me?.name}</div>
          <button
            onClick={() => setShowAdd(true)}
            className="mb-4 w-full rounded-xl bg-white px-3 py-2 text-black hover:opacity-90"
          >
            Add Blog
          </button>

          <div className="rounded-xl border border-neutral-700 p-2">
            <div className="mb-2 text-sm font-medium text-neutral-300">Your Blogs</div>
            <ul className="space-y-2 max-h-[50vh] overflow-auto pr-1">
              {(!Array.isArray(myBlogs) || myBlogs.length === 0) && (
                <li className="text-sm text-neutral-500">No blogs yet.</li>
              )}
              {Array.isArray(myBlogs) &&
                myBlogs.map((b) => (
                  <li
                    key={b._id}
                    className="rounded-lg border border-neutral-700 bg-neutral-900 p-2 text-sm"
                  >
                    <div className="font-semibold">{b.title}</div>
                    <div className="line-clamp-2 text-neutral-400">{b.description}</div>
                  </li>
                ))}
            </ul>
          </div>
        </aside>

        {/* Main */}
        <main className="col-span-12 md:col-span-9 lg:col-span-9 rounded-2xl border border-neutral-700 bg-neutral-800/50 p-4">
          <div className="mb-3 text-neutral-300">All Blogs</div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {Array.isArray(blogs) &&
  blogs.map((b) => (
    <Link key={b._id} href={`/blog/${b._id}`} className="block">
      <article className="overflow-hidden rounded-xl border border-neutral-700 bg-neutral-900 hover:border-neutral-500 transition">
        {b.image ? (
          <img
            src={b.image}
            alt={b.title}
            className="h-40 w-full object-cover"
            onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }}
          />
        ) : null}
        <div className="p-3">
          <h3 className="mb-1 line-clamp-1 font-semibold">{b.title}</h3>
          <p className="line-clamp-3 text-sm text-neutral-400">{b.description}</p>
        </div>
      </article>
    </Link>
))}

          </div>
        </main>
      </div>

      {showAdd && (
        <AddBlogModal
          onClose={() => setShowAdd(false)}
          onCreated={(nb) => {
            // normalize the single created blog too
            const blog = (nb?.blog ?? nb?.Blog ?? nb) as Blog;
            setMyBlogs((prev) => [blog, ...(Array.isArray(prev) ? prev : [])]);
            setBlogs((prev) => [blog, ...(Array.isArray(prev) ? prev : [])]);
          }}
        />
      )}
    </div>
  );
}

function AddBlogModal({
  onClose,
  onCreated,
}: {
  onClose: () => void;
  onCreated: (b: any) => void;
}) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const me = getUser();

  async function createBlog(e: React.FormEvent) {
    e.preventDefault();
    if (!me) return;
    setError(null);
    setLoading(true);
    try {
      const payload = { title, description, image, user: me._id };
      const data = await api<any>(`/blog/add`, {
        method: 'POST',
        body: JSON.stringify(payload),
      });
      onCreated(data);
      onClose();
    } catch (err: any) {
      setError(err?.message || 'Failed to create');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-4">
      <div className="w-full max-w-lg rounded-2xl border border-neutral-700 bg-neutral-800 p-4">
        <div className="mb-3 text-lg font-semibold">Add Blog</div>
        <form onSubmit={createBlog} className="space-y-3">
          <div>
            <label className="mb-1 block text-sm text-neutral-300">Title</label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              className="w-full rounded-xl border border-neutral-600 bg-neutral-900 px-3 py-2 outline-none focus:ring-2 focus:ring-white"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm text-neutral-300">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              className="h-28 w-full resize-none rounded-xl border border-neutral-600 bg-neutral-900 px-3 py-2 outline-none focus:ring-2 focus:ring-white"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm text-neutral-300">Image URL</label>
            <input
              value={image}
              onChange={(e) => setImage(e.target.value)}
              placeholder="https://example.com/pic.jpg"
              className="w-full rounded-xl border border-neutral-600 bg-neutral-900 px-3 py-2 outline-none focus:ring-2 focus:ring-white"
            />
            <p className="mt-1 text-xs text-neutral-500">
              Leave blank if you don’t have an image.
            </p>
          </div>
          {error && <p className="text-sm text-red-400">{error}</p>}
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-neutral-600 px-3 py-2"
            >
              Cancel
            </button>
            <button
              disabled={loading}
              className="rounded-xl bg-white px-4 py-2 text-black disabled:opacity-70"
            >
              {loading ? 'Saving…' : 'Create'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
