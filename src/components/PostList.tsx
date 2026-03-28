'use client';

import { usePosts } from '@/hooks/usePosts';
import { usePostStore } from '@/store/usePostStore';
import Link from 'next/link';

export const PostList = () => {
  const { posts, isLoading, error } = usePosts();
  const { searchQuery, setSearchQuery } = usePostStore();

  if (isLoading)
    return (
      <div className='text-center py-20 text-gray-400 font-bold'>
        Loading...
      </div>
    );
  if (error)
    return (
      <div className='text-center py-20 text-red-400'>Error loading posts.</div>
    );

  const filteredPosts = posts.filter((post) => {
    const query = searchQuery.toLocaleLowerCase();
    return (
      post.title.toLocaleLowerCase().includes(query) ||
      post.content.toLocaleLowerCase().includes(query)
    );
  });

   return (
     <div className='max-w-6xl mx-auto px-6'>
       <div className='mb-12 max-w-md mx-auto'>
         <input
           type='text'
           placeholder='Search stories...'
           value={searchQuery}
           onChange={(e) => setSearchQuery(e.target.value)}
           className='w-full px-5 py-3 bg-white dark:bg-white/5 border border-gray-100 dark:border-white/10 rounded-xl outline-none focus:ring-1 focus:ring-gray-300 transition-all font-medium'
         />
       </div>
       <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
         {filteredPosts.map((post) => (
           <Link key={post.id} href={`/posts/${post.id}`} className='group'>
             <div className='flex flex-col h-full p-6 bg-white dark:bg-[#0f0f0f] border border-gray-100 dark:border-white/10 rounded-2xl hover:border-gray-300 dark:hover:border-white/30 transition-all duration-300 shadow-sm'>
               <div className='mb-4'>
                 <span className='bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-gray-400 px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider'>
                   Article
                 </span>
               </div>
               <h2 className='text-xl font-bold text-gray-900 dark:text-white mb-3 leading-tight group-hover:text-gray-600 dark:group-hover:text-gray-300 transition-colors'>
                 {post.title}
               </h2>
               <p className='text-gray-500 dark:text-gray-400 line-clamp-3 mb-6 text-sm leading-relaxed flex-grow font-medium'>
                 {post.content}
               </p>
               <div className='flex items-center gap-3 pt-4 border-t border-gray-50 dark:border-white/5'>
                 <div className='flex flex-col'>
                   <span className='text-[10px] text-gray-400 font-bold uppercase'>
                     {post.createdAt
                       .toDate()
                       .toLocaleDateString('uk-UA', {
                         day: 'numeric',
                         month: 'short',
                       })}
                   </span>
                 </div>
               </div>
             </div>
           </Link>
         ))}
       </div>
     </div>
   );
};
