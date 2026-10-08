/** In-memory stand-in for @react-native-async-storage/async-storage (tests only). */
const store = new Map<string, string>();

const AsyncStorageMock = {
  getItem: async (key: string): Promise<string | null> => (store.has(key) ? store.get(key)! : null),
  setItem: async (key: string, value: string): Promise<void> => {
    store.set(key, value);
  },
  removeItem: async (key: string): Promise<void> => {
    store.delete(key);
  },
  clear: async (): Promise<void> => {
    store.clear();
  },
  getAllKeys: async (): Promise<string[]> => [...store.keys()],
};

export default AsyncStorageMock;
