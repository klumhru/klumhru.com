# klumhru.com

Högni Gylfason's personal site: one static page, no build step.

- `public/` is the whole site. Edit `public/index.html` and open it through a local server, for example `python3 -m http.server -d public`.
- `firebase.json` configures Firebase Hosting. Deploy with `firebase deploy --only hosting`.
- `public/flutter_service_worker.js` and `public/service-worker.js` are the same script. They remove the caches left behind by the earlier Flutter and React sites.
- `public/hogni-gylfason-cv.pdf` is the CV behind the download links. Replace the file to update it.

The font is Schibsted Grotesk, under the SIL Open Font License.
