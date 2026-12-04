import '@testing-library/jest-dom/vitest';
import { afterEach } from 'vitest';
import { cleanup } from '@testing-library/react';

// Unmount rendered components and wipe localStorage between tests
// so every test starts from a clean state.
afterEach(() => {
  cleanup();
  localStorage.clear();
});
