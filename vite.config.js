import { defineConfig } from 'vite';

import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';

import { mdsvex } from 'mdsvex';
import { page_data } from '@mdsvex/plugin-page-data';
import { numbering } from '@mdsvex/plugin-numbering';
import { references } from '@mdsvex/plugin-references';
import { external_links } from '@mdsvex/plugin-external-links';
import { toc } from '@mdsvex/plugin-toc';
import { anchors } from '@mdsvex/plugin-anchors';
import { figures } from '@mdsvex/plugin-figures';
import { code_blocks } from '@mdsvex/plugin-code-blocks';
import { tabs } from '@mdsvex/plugin-tabs';
import { steps } from '@mdsvex/plugin-steps';
import { elements } from '@mdsvex/plugin-elements';
import { callouts } from '@mdsvex/plugin-callouts';

export default defineConfig({
    plugins: [
        mdsvex({
            heading_ids: true,
            unwrap_images: true,
            plugins: [
                callouts(),
                elements(),
                steps(),
                tabs(),
                code_blocks(),
                figures(),
                anchors(),
                toc(),
                external_links({ target: "_blank" }),
                references(),
                numbering(),
                page_data()
            ]
        }),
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
