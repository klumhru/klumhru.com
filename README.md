# klumhru.com

Högni Gylfason's personal site: one static page, no build step.

- `public/` is the whole site. Edit `public/index.html` and open it through a local server, for example `python3 -m http.server -d public`.
- `firebase.json` configures Firebase Hosting. Deploy with `firebase deploy --only hosting`.
- `public/flutter_service_worker.js` removes the cache left behind by the previous Flutter site.

The font is Schibsted Grotesk, under the SIL Open Font License.
