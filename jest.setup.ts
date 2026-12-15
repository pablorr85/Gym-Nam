// Prefix with `mock` so Babel's jest.mock hoisting permits referencing it inside factories
const mockMemoryStorage = new Map<string, string>();

jest.mock('@react-native-async-storage/async-storage', () => ({
  __esModule: true,
  default: {
    getItem: jest.fn(async (key: string) => mockMemoryStorage.get(key) ?? null),
    setItem: jest.fn(async (key: string, value: string) => {
      mockMemoryStorage.set(key, value);
    }),
    removeItem: jest.fn(async (key: string) => {
      mockMemoryStorage.delete(key);
    }),
    clear: jest.fn(async () => {
      mockMemoryStorage.clear();
    }),
    getAllKeys: jest.fn(async () => Array.from(mockMemoryStorage.keys())),
  },
  __memoryStorage: mockMemoryStorage,
}));

jest.mock('@expo/vector-icons', () => {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const mockReact = require('react');
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const { Text } = require('react-native');
  return {
    Ionicons: ({ name, ...props }: { name: string }) =>
      mockReact.createElement(Text, { ...props, testID: `icon-${name}` }, name),
  };
});

jest.mock('expo-router', () => ({
  router: {
    push: jest.fn(),
    replace: jest.fn(),
    back: jest.fn(),
  },
  Link: ({ children }: { children: unknown }) => children,
  useLocalSearchParams: jest.fn(() => ({})),
}));

beforeEach(() => {
  mockMemoryStorage.clear();
  jest.clearAllMocks();
});
