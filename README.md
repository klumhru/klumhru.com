# klumhru.com

Högni Gylfason's personal site and CV, both built from one file.

`profile.yaml` is the source of truth for roles, dates, projects, skills and wording. Edit it, then:

```sh
npm install      # the first time
npm run build    # writes public/index.html and public/hogni-gylfason-cv.pdf
npm test         # checks that both match profile.yaml
```

Commit the built files with the change, because a deploy uploads `public/` as it is. The CV is printed with Google Chrome. If the build can't find it, set `CHROME_PATH`.

- The page's layout is in `build/site.mjs` and the CV's is in `build/cv.mjs`. Don't edit the built files.
- LinkedIn is a copy. After a change to `profile.yaml`, update the profile there by hand from the `linkedin` entries.
- This repository is public. Add only what can be published.
- To see the page, run `python3 -m http.server -d public`.
- `firebase.json` configures Firebase Hosting. Deploy with `firebase deploy --only hosting`.
- `public/flutter_service_worker.js` and `public/service-worker.js` are the same script. They remove the caches left behind by the earlier Flutter and React sites.

The font is Schibsted Grotesk, under the SIL Open Font License.
