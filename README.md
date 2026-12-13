# AuraGo website

[Explore the desktop](https://antibyte.github.io/aurago-web/) · [Browse apps](https://antibyte.github.io/aurago-web/#apps) · [Watch the anthem](https://antibyte.github.io/aurago-web/#anthem)

## Publishing

GitHub Pages uses GitHub Actions. A push to `main` or a manual run of `.github/workflows/pages.yml` publishes `index.html`, `fonts/`, `screens/` and the verified streaming files. The MP4s, WebVTT tracks, cover and AuraGo README thumbnail live in the [media release](https://github.com/antibyte/aurago-web/releases/tag/media-anthem-v1), outside Git. Only the 720p cut is served by Pages. The Full HD link downloads directly from the release.

For a new cut, publish a versioned media release, update the download link and the workflow's release URL, filenames and SHA-256 checksums. Preserve the public `#anthem` anchor and `media/anthem-preview.webp` URL used in the AuraGo README. A failed asset check stops the deployment and keeps the previous site live.

## Desktop tour

- Keep the German and English copy, screenshot pairs and app names in sync. The static catalog mirrors the eight categories returned by `desktop.BuiltinApps()` with the Start menu visibility filters and localized desktop names. Update the count with each inventory change. Search runs entirely in the browser.
- Capture the real desktop in both languages with isolated sample data. Keep credentials, private messages, local paths and real infrastructure out of screenshots. The tour uses 8:5 WebP images. Keep the 1600 × 1000 Mission Control and Agent Chat placement aligned with the two detail crops. Check the Docker Manager crop separately.
- The app icon sheet is a 10-column capture of the desktop icon renderer, sorted by app ID, with 72 × 72 pixel tiles. Match catalog order to the sheet. Adjust the CSS background proportions and position calculation if the row count changes.
- Before publishing, verify all nine views, keyboard and touch navigation, search and categories, mobile layout, installation tabs and the anthem links. Check playback and captions on the deployed site.

## Credits

The screenshots, gopher and launcher come from [AuraGo](https://github.com/antibyte/AuraGo/tree/bd30dae4fac6544c3b1b1464d4e571968c363e9b/ui). The icon sheet captures the Fruity desktop artwork. Icon sources and notices include [WhiteSur by Vince Liuice](https://github.com/vinceliuice/WhiteSur-icon-theme/tree/bab5833b5cae200bccb786a2d3d6afa2201e7806), [WhiteSur source files and manifest](https://github.com/antibyte/AuraGo/tree/bd30dae4fac6544c3b1b1464d4e571968c363e9b/ui/img/whitesur), and [Papirus by the Papirus Development Team](https://github.com/antibyte/AuraGo/tree/bd30dae4fac6544c3b1b1464d4e571968c363e9b/ui/img/papirus). Those icon themes retain their [GPL-3.0 license](screens/GPL-3.0.txt). See [AuraGo third-party notices](https://github.com/antibyte/AuraGo/blob/main/licences/THIRD_PARTY_NOTICES.md) and the font licenses in `fonts/`.
