# AuraGo website

[Open the site](https://antibyte.github.io/aurago-web/) or [watch the anthem](https://antibyte.github.io/aurago-web/#anthem).

GitHub Pages uses GitHub Actions. A push to `main` or a manual run of `.github/workflows/pages.yml` publishes `index.html`, `fonts/` and the verified streaming files. The MP4s, WebVTT tracks, cover and README thumbnail live in the [media release](https://github.com/antibyte/aurago-web/releases/tag/media-anthem-v1), outside Git. Only the 720p cut is served by Pages. The Full HD link downloads directly from the release.

For a new cut, publish a versioned media release, update the download link and the workflow's release URL, filenames and SHA-256 checksums. Preserve the public `#anthem` anchor and `media/anthem-preview.webp` URL used in the AuraGo README. Check both languages, playback, scrolling, subtitles and downloads after deployment. A failed asset check stops the deployment and keeps the previous site live.
