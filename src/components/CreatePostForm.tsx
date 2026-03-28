'use client';

import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { collection, addDoc, updateDoc, doc, Timestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { postSchema, PostFormData } from '@/schemas/post.schema';
import { usePosts } from '@/hooks/usePosts';
import { usePostStore } from '@/store/usePostStore';

export const PostFormModal = () => {
  const { mutate } = usePosts();
  const { isCreateModalOpen, toggleCreateModal, editingPost } = usePostStore();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<PostFormData>({
    resolver: zodResolver(postSchema),
    defaultValues: editingPost || { title: '', content: '' },
  });

  useEffect(() => {
    if (editingPost) {
      reset(editingPost);
    } else {
      reset({ title: '', content: '' });
    }
  }, [editingPost, reset]);

  const onSubmit = async (data: PostFormData) => {
    try {
      if (editingPost) {
        await updateDoc(doc(db, 'posts', editingPost.id), {
          ...data,
          updatedAt: Timestamp.now(),
        });
      } else {
        await addDoc(collection(db, 'posts'), {
          ...data,
          createdAt: Timestamp.now(),
        });
      }
      mutate();
      reset();
      toggleCreateModal();
    } catch (e) {
      console.error(e);
    }
  };

  if (!isCreateModalOpen) return null;

  return (
    <div
      onClick={toggleCreateModal}
      className='fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md transition-all animate-in fade-in duration-300'
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className='w-full max-w-2xl bg-white dark:bg-zinc-950 border border-gray-100 dark:border-zinc-800 rounded-[2rem] p-8 md:p-12 shadow-2xl relative transition-all animate-in zoom-in-95 duration-300'
      >
        <button
          onClick={toggleCreateModal}
          className='absolute cursor-pointer top-6 right-6 p-2 text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/10 rounded-full transition-all'
        >
          <svg
            className='w-6 h-6'
            fill='none'
            stroke='currentColor'
            viewBox='0 0 24 24'
          >
            <path
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth='2.5'
              d='M6 18L18 6M6 6l12 12'
            />
          </svg>
        </button>

        <h2 className='text-3xl font-bold mb-2 text-gray-900 dark:text-white tracking-tight'>
          {editingPost ? 'Edit Story.' : 'Tell a Story.'}
        </h2>
        <p className='text-gray-400 mb-8 font-medium'>
          {editingPost
            ? 'Refine your thoughts and update your story.'
            : 'Capture your thoughts and share with the world.'}
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className='space-y-6'>
          <div className='space-y-2'>
            <label className='text-xs uppercase tracking-widest font-black text-gray-400 px-1'>
              Concept
            </label>
            <input
              {...register('title')}
              type='text'
              placeholder='Add a catchy title...'
              className='w-full bg-gray-50 dark:bg-white/5 px-6 py-4 rounded-xl outline-none border border-transparent focus:border-gray-200 dark:focus:border-white/20 transition-all font-bold text-lg text-gray-900 dark:text-white placeholder-gray-400'
            />
            {errors.title && (
              <p className='text-red-500 text-[10px] font-bold px-1'>
                {errors.title.message}
              </p>
            )}
          </div>

          <div className='space-y-2'>
            <label className='text-xs font-black uppercase tracking-widest text-gray-400 ml-1'>
              Content
            </label>
            <textarea
              {...register('content')}
              placeholder='Write your story here...'
              className='w-full bg-gray-50 dark:bg-white/5 px-6 py-4 rounded-xl outline-none border border-transparent focus:border-gray-200 dark:focus:border-white/20 transition-all font-medium min-h-[200px] text-lg text-gray-900 dark:text-white placeholder-gray-400'
            />
            {errors.content && (
              <p className='text-red-500 text-[10px] font-bold px-1'>
                {errors.content.message}
              </p>
            )}
          </div>

          <div className='pt-4'>
            <button
              type='submit'
              disabled={isSubmitting}
              className='w-full cursor-pointer bg-brand dark:bg-white dark:text-black text-white py-4 rounded-xl font-bold text-lg hover:bg-brand-light dark:hover:bg-gray-200 transition-all shadow-xl shadow-gray-200/50 dark:shadow-none disabled:opacity-50'
            >
              {isSubmitting
                ? editingPost
                  ? 'Updating...'
                  : 'Publishing...'
                : editingPost
                ? 'Update Story'
                : 'Publish Story'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
