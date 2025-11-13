import { create } from 'zustand';

const useSubmissionStore = create((set) => ({
  showThankYou: false,
  setShowThankYou: (value) => set({ showThankYou: value }),
}));

export default useSubmissionStore;

