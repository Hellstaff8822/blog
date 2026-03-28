'use client';

import { PostList } from '@/components/PostList';
import { PostFormModal } from '@/components/CreatePostForm';
import { usePostStore } from '@/store/usePostStore';

export default function Home() {
  const { toggleCreateModal } = usePostStore();

  return (
    <main className='min-h-screen pb-20'>
      <header className='pt-20 pb-12 px-6 text-center'>
        <h1 className='text-5xl md:text-7xl font-bold text-gray-900 dark:text-white tracking-tighter mb-6'>
          The Blog.
        </h1>
        <p className='text-lg md:text-xl text-gray-500 dark:text-gray-400 max-w-xl mx-auto mb-10 leading-relaxed font-medium'>
          A place where stories come to life. <br className='hidden md:block' />{' '}
          Simple, beautiful, fast.
        </p>
        <button
          onClick={toggleCreateModal}
          className='bg-brand cursor-pointer dark:bg-white dark:text-black text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-brand-light dark:hover:bg-gray-200 transition-all shadow-lg shadow-gray-200/50 dark:shadow-none'
        >
          Create New Story
        </button>
      </header>

      <PostList />
      <PostFormModal />
    </main>
  );
}
