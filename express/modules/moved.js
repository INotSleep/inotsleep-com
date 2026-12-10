/**
 * Pages that moved to another site, redirected permanently so links and search engines follow.
 *
 * Detour's wiki moved to its own site on 2026-12-10:
 *   /projects/detour/wiki             -> https://detourssh.com/docs/
 *   /projects/detour/wiki/<a>/<b>     -> https://detourssh.com/docs/<a>/<b>/
 * The pages keep their section and page names; ?lang= is dropped (the docs are in English).
 */
const DETOUR_WIKI = /^\/projects\/detour\/wiki(?:\/(.*))?$/;
const SEGMENT = /^[a-z0-9-]+$/;

/**
 * @param {import('express').Express} app
 */
function init(app) {
    app.get(DETOUR_WIKI, (req, res) => {
        const rest = (req.params[0] || "").split("/").filter(Boolean);
        const tail = rest.length && rest.every((s) => SEGMENT.test(s)) ? `${rest.join("/")}/` : "";
        res.redirect(301, `https://detourssh.com/docs/${tail}`);
    });
}

export default {
    init,
    // Before the static files and the app's own pages.
    priority: 1000
}
