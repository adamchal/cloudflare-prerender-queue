// Server-rendered endpoint so the build is hybrid (not fully static),
// which triggers the prerender worker for the static pages.
export const prerender = false;

export const GET = () => new Response("ok");
