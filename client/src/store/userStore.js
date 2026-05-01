import { create } from 'zustand';

const defaultProfile = {
  name: 'Daniyar', age: 18, gender: 'Male', university: 'SDU University',
  budgetMin: 70000, budgetMax: 120000, preferredCity: 'Almaty', preferredArea: 'Kaskelen',
  cleanliness: 'high', sleepSchedule: 'flexible', lifestyle: 'quiet', smoking: 'non-smoker',
  guests: 'rarely', interests: ['studying', 'tech', 'movies', 'gym'],
  bio: 'First-year IT student looking for a calm and affordable place near university.'
};

export const useUserStore = create((set) => ({
  user: defaultProfile,
  isLoggedIn: true,
  likedRoommates: [],
  setUser: (user) => set({ user }),
  updateUser: (patch) => set((state) => ({ user: { ...state.user, ...patch } })),
  login: () => set({ isLoggedIn: true }),
  likeRoommate: (id) => set((state) => ({ likedRoommates: [...new Set([...state.likedRoommates, id])] }))
}));
