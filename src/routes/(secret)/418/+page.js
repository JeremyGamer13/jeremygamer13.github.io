import { error } from '@sveltejs/kit';

export const prerender = false;

/** @type {import('./$types').LayoutServerLoad} */
export function load() {
    error(418, {
        message: "I'm a teapot",
    });
}