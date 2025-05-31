// jest-dom adds custom jest matchers for asserting on DOM nodes.
// allows you to do things like:
// expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom
import '@testing-library/jest-dom';
import '@testing-library/jest-dom/extend-expect';
import MatchMediaMock from 'jest-matchmedia-mock';
import ResizeObserver from 'resize-observer-polyfill';

let matchMedia: MatchMediaMock;

beforeAll(() => {
  matchMedia = new MatchMediaMock();
  window.ResizeObserver = ResizeObserver;
});

afterEach(() => {
  matchMedia.clear();
});

// Initialize matchMedia mock for Material UI and react-slick (enquire.js)
if (!window.matchMedia) {
  window.matchMedia = jest.fn().mockImplementation(query => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: jest.fn(),
    removeListener: jest.fn(),
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn(),
  }));
}

// Mock ResizeObserver
if (!window.ResizeObserver) {
  window.ResizeObserver = jest.fn().mockImplementation(() => ({
    observe: jest.fn(),
    unobserve: jest.fn(),
    disconnect: jest.fn(),
  }));
}

// Initialize default window dimensions
Object.defineProperties(window, {
  innerWidth: {
    writable: true,
    configurable: true,
    value: 1024
  },
  innerHeight: {
    writable: true,
    configurable: true,
    value: 768
  }
});

// Don't throw on certain expected test behaviors
const originalError = console.error;
console.error = (...args) => {
  // Ignore "Warning: Attempted to synchronously unmount a root while React was already rendering"
  // This is a known issue with React testing and doesn't affect functionality
  if (args[0]?.includes?.('Attempted to synchronously unmount a root')) {
    return;
  }
  // Ignore ResizeObserver errors in tests
  if (args[0]?.toString?.()?.includes?.('ResizeObserver')) {
    return;
  }
  originalError.call(console, ...args);
};

const warn = console.warn;
console.warn = (...args) => {
  // Ignore certain known warnings in tests
  if (args[0]?.includes?.('matchMedia')) {
    return;
  }
  warn(...args);
};
