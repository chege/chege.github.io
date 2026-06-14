/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
	theme: {
		extend: {
			colors: {
				canvas: 'var(--color-canvas)',
				ink: 'var(--color-ink)',
				line: 'var(--color-line)',
				'muted-grey': 'var(--color-muted-grey)',
				// Keep legacy colors as fallback if needed by other sections
				bg: 'var(--color-canvas)',
				surface: '#1e2022',
				'text-primary': 'var(--color-muted-grey)',
				accent: '#2c2e30',
				hook: '#1a73e8',
			},
			fontFamily: {
				heading: ['CameraPlainVariable', 'sans-serif'],
				sans: ['Urbanist', 'sans-serif'],
				serif: ['Epilogue', 'serif'],
				mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
			},
		},
	},
	plugins: [],
};
