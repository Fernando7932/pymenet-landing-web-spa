/// <reference types="vitest" />
import { defineConfig } from 'vitest/config';

import path from 'node:path';
export default defineConfig({
	test: {
		globals: true,
		environment: 'jsdom',
		setupFiles: ['./src/setup-test.ts'],
		include: ['src/**/*.{test,spec}.{js,ts,jsx,tsx}'],
		alias: {
			'@': path.resolve(__dirname, './src'),
		},
		coverage: {
			provider: 'v8',
			reporter: ['text', 'html', 'json'],
			reportsDirectory: './coverage',
			include: ['src/**/*'],
			exclude: ['node_modules/', 'dist/'],
		},
	},
});
