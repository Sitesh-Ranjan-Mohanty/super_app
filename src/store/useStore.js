import { create } from "zustand";

const defaultUser = {
  name: "",
  username: "",
  email: "",
  mobile: "",
};

const readStoredJSON = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key)) || fallback;
  } catch {
    return fallback;
  }
};

export const useStore = create((set) => ({
  user: readStoredJSON("super_app_user", defaultUser),
  categories: readStoredJSON("super_app_categories", []),
  notes: localStorage.getItem("super_app_notes") || "",

  setUser: (user) => {
    localStorage.setItem("super_app_user", JSON.stringify(user));
    set({ user });
  },

  setCategories: (categories) => {
    localStorage.setItem("super_app_categories", JSON.stringify(categories));
    set({ categories });
  },

  setNotes: (notes) => {
    localStorage.setItem("super_app_notes", notes);
    set({ notes });
  },

  resetStore: () => {
    localStorage.removeItem("super_app_user");
    localStorage.removeItem("super_app_categories");
    localStorage.removeItem("super_app_notes");
    set({ user: defaultUser, categories: [], notes: "" });
  },
}));
