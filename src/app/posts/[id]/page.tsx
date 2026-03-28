'use client';

import { use } from 'react';
import useSWR from 'swr';
import { singlePostFetch } from '@/lib/fetch';
import { CommentsSection } from '@/components/CommentsSection';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { deleteDoc, doc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { usePostStore } from '@/store/usePostStore';

export default function PostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolvedParams = use(params);
  const id = resolvedParams.id;
  const {
    data: post,
    isLoading,
    error,
  } = useSWR(['post', id], () => singlePostFetch(id));
  const router = useRouter();
  const { setEditingPost } = usePostStore();

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this story?')) return;
    try {
      await deleteDoc(doc(db, 'posts', id));
      router.push('/');
    } catch (e) {
      console.error(e);
      alert('Failed to delete post');
    }
  };

  const handleEdit = () => {
    if (!post) return;
    setEditingPost({
      id,
      title: post.title,
      content: post.content,
    });
  };

  if (isLoading)
    return (
      <div className='text-center py-40 text-gray-400 font-bold'>
        Loading...
      </div>
    );
  if (error || !post)
    return (
      <div className='text-center py-40 text-red-400 font-bold'>Not found.</div>
    );

 return (
   <div className='max-w-4xl mx-auto px-6 py-12'>
     <Link
       href='/'
       className='inline-flex items-center gap-2 mb-8 text-gray-500 hover:text-gray-900 dark:hover:text-white font-bold transition-colors text-xs uppercase tracking-widest'
     >
       ← Return back
     </Link>
     <article className='mb-12'>
       <div className='mb-6 flex items-center gap-3'>
         <span className='bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-gray-400 px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest'>
           Article
         </span>
         <span className='text-gray-300 dark:text-gray-800 font-bold'>•</span>
         <time className='text-gray-400 font-bold text-xs uppercase tracking-wider'>
           {post.createdAt
             .toDate()
             .toLocaleDateString('uk-UA', {
               day: 'numeric',
               month: 'long',
               year: 'numeric',
             })}
         </time>
       </div>

       <div className='flex items-center justify-between gap-4 mb-8'>
         <h1 className='text-4xl md:text-5xl font-bold text-gray-900 dark:text-white tracking-tight leading-tight'>
           {post.title}
         </h1>
         <div className='flex items-center gap-2'>
           <button
             onClick={handleDelete}
             className='p-3 cursor-pointer text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-xl transition-all border border-gray-100 dark:border-white/5 shadow-sm'
             title='Delete Story'
           >
             <svg
               className='w-5 h-5'
               fill='none'
               stroke='currentColor'
               viewBox='0 0 24 24'
             >
               <path
                 strokeLinecap='round'
                 strokeLinejoin='round'
                 strokeWidth='2'
                 d='M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16'
               />
             </svg>
           </button>
         </div>
       </div>
       <div className='prose prose-lg dark:prose-invert max-w-none'>
         <p className='text-lg md:text-xl text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-wrap font-medium'>
           {post.content}
         </p>
       </div>
     </article>
     <div className='pt-12 border-t border-gray-100 dark:border-white/5'>
       <CommentsSection postId={id} />
     </div>
   </div>
 );
}

