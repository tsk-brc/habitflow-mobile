const { transformIgnorePatterns } = require('jest-expo/jest-preset');

module.exports = {
  preset: 'jest-expo',
  globalSetup: '<rootDir>/jest.global-setup.js',
  setupFiles: ['<rootDir>/jest.setup.ts'],
  // uuidはESMだけで配布されているので、jest-expoが変換しないnode_modulesの対象から外す
  transformIgnorePatterns: transformIgnorePatterns.map((pattern) =>
    pattern.replace('(?!(', '(?!(uuid|'),
  ),
  // 指定しないと、テストから一度も読み込まれないファイルが集計から抜け、カバレッジが実際より高く出る
  collectCoverageFrom: ['src/**/*.{ts,tsx}', 'app/**/*.{ts,tsx}'],
  coverageReporters: ['text', 'html', 'json-summary'],
};
