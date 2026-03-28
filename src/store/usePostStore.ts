import { create } from 'zustand';

interface PostState {
  searchQuery: string;
  isCreateModalOpen: boolean;
  editingPost: { id: string; title: string; content: string } | null;
  setSearchQuery: (query: string) => void;
  toggleCreateModal: () => void;
  setEditingPost: (
    post: { id: string; title: string; content: string } | null
  ) => void;
}

export const usePostStore = create<PostState>((set) => ({
  searchQuery: '',
  isCreateModalOpen: false,
  editingPost: null,
  setSearchQuery: (query) => set({ searchQuery: query }),
  toggleCreateModal: () =>
    set((state) => ({
      isCreateModalOpen: !state.isCreateModalOpen,
      editingPost: state.isCreateModalOpen ? null : state.editingPost,
    })),
  setEditingPost: (post) => set({ editingPost: post, isCreateModalOpen: !!post }),
}));
