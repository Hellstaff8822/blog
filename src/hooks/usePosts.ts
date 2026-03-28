'use client';
import useSWR from 'swr';
import { postFetch } from '@/lib/fetch';

export const usePosts = () => {
  const { data, error, isLoading, mutate } = useSWR('posts', postFetch);

  return {
    posts: data || [],
    error,
    isLoading,
    mutate,
  };
};
