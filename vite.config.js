import { mdsvex } from 'mdsvex';
import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
        sveltekit({
            dynamicCompileOptions: ({ filename }) => filename.includes('node_modules') ? undefined : { runes: true },
			preprocess: [mdsvex()],
			extensions: ['.svelte', '.svx'],
			compilerOptions: { runes: true },
            adapter: adapter({
                // default options are shown. On some platforms
                // these options are set automatically — see below
                pages: 'public',
                assets: 'public',
                fallback: '404.html',
                precompress: true,
                strict: true
            }),
            paths: {
                origin: 'https://jeremygamer13.github.io',
            },
            prerender: {
                handleHttpError: "warn"
            }
		})
	]
});
