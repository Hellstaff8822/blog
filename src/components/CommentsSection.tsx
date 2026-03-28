'use client';

import { useState } from 'react';
import useSWR from 'swr';
import {
  collection,
  addDoc,
  deleteDoc,
  doc,
  Timestamp,
} from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { commentsFetch } from '@/lib/fetch';

export const CommentsSection = ({ postId }: { postId: string }) => {
  const { data: comments, mutate } = useSWR(['comments', postId], () =>
    commentsFetch(postId)
  );
  const [content, setContent] = useState('');
  const [author, setAuthor] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim() || !author.trim()) return;

    setIsSubmitting(true);
    try {
      await addDoc(collection(db, 'posts', postId, 'comments'), {
        content,
        author,
        createdAt: Timestamp.now(),
      });
      setContent('');
      setAuthor('');
      mutate();
    } catch (e) {
      console.error(e);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (commentId: string) => {
    if (!confirm('Are you sure you want to delete this comment?')) return;
    try {
      await deleteDoc(doc(db, 'posts', postId, 'comments', commentId));
      mutate();
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className='mt-8'>
      <div className='flex items-center gap-3 mb-8'>
        <h3 className='text-2xl font-bold text-gray-900 dark:text-white tracking-tight'>
          Discussion
        </h3>
        <span className='bg-brand/10 text-brand px-2.5 py-1 rounded-lg text-[10px] font-black'>
          {comments?.length || 0}
        </span>
      </div>

      <form
        onSubmit={handleSubmit}
        className='mb-12 glass rounded-3xl p-8 shadow-lg shadow-gray-200/20 dark:shadow-none border border-gray-100 dark:border-white/5'
      >
        <div className='space-y-6'>
          <input
            type='text'
            placeholder='Your name'
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            className='w-full bg-transparent border-b border-gray-100 dark:border-white/10 focus:border-brand py-2 outline-none transition-all font-bold text-base text-gray-900 dark:text-white'
            required
          />
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className='w-full bg-gray-50/50 dark:bg-white/5 p-4 rounded-xl outline-none focus:ring-2 focus:ring-brand/20 transition-all font-medium min-h-[100px] text-sm text-gray-900 dark:text-white'
            required
          />
          <button
            type='submit'
            disabled={isSubmitting}
            className='px-6 py-2 cursor-pointer bg-brand dark:bg-white dark:text-black text-white rounded-xl font-bold text-sm hover:bg-brand-light dark:hover:bg-gray-200 transition-all disabled:opacity-50'
          >
            {isSubmitting ? 'Posting...' : 'Post Comment'}
          </button>
        </div>
      </form>

      <div className='space-y-8 max-w-2xl'>
        {comments?.map((comment) => (
          <div key={comment.id} className='relative pl-12 group'>
            <div className='absolute left-0 top-0 w-8 h-8 rounded-full bg-gray-100 dark:bg-white/10 flex items-center justify-center font-bold text-gray-400 text-[10px]'>
              {comment.author?.[0]?.toUpperCase() || '?'}
            </div>
            <div className='flex justify-between items-center mb-1'>
              <span className='font-bold text-gray-800 dark:text-gray-200 text-sm'>
                {comment.author}
              </span>
              <div className='flex items-center gap-2'>
                <span className='text-[10px] text-gray-400 font-medium'>
                  {comment.createdAt?.toDate().toLocaleDateString()}
                </span>
                <button
                  onClick={() => handleDelete(comment.id)}
                  className='p-2 cursor-pointer text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-lg transition-all'
                  title='Delete comment'
                >
                  <svg
                    className='w-3 h-3'
                    fill='none'
                    stroke='currentColor'
                    viewBox='0 0 24 24'
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2}
                      d='M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16'
                    />
                  </svg>
                </button>
              </div>
            </div>
            <p className='text-gray-600 dark:text-gray-400 leading-relaxed text-sm font-medium'>
              {comment.content}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};
