// The sections and `/api` go through here (`_routes.json`, made by scripts/generate-config.mjs); every other file is served as it is.
// Each page leaves with what the admin panel published last, read from its database. If that fails, the page
// is the one of the last build: the site never depends on the panel to open.
import { answerFile, answerPage } from '../scripts/live-content.mjs';
import content from '../content/portfolio.json';
import files from '../content/files.json';

export const onRequestGet = (context) => {
  const { pathname } = new URL(context.request.url);
  return pathname.startsWith('/api/')
    ? answerFile(context.request, context.env.PANEL)
    : answerPage(context, { content, files }, (html) =>
        new HTMLRewriter().on('head', {
          element: (head) => void head.append(html, { html: true }),
        }),
      );
};
