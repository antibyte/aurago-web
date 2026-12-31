# AuraGo website

[Explore the desktop](https://antibyte.github.io/aurago-web/) · [Browse apps](https://antibyte.github.io/aurago-web/#apps) · [Videos](https://antibyte.github.io/aurago-web/#videos) · [Watch the anthem](https://antibyte.github.io/aurago-web/#anthem)

## Publishing

GitHub Pages uses GitHub Actions. A push to `main` or a manual run of `.github/workflows/pages.yml` publishes `index.html`, `fonts/`, `screens/` and verified video assets. Only the 720p streams, WebP posters, preview and WebVTT tracks are served by Pages. Full HD downloads come directly from the [Voxel Territory](https://github.com/antibyte/aurago-web/releases/tag/media-voxel-territory-v1) and [anthem](https://github.com/antibyte/aurago-web/releases/tag/media-anthem-v2) media releases. A failed asset check stops the deployment and keeps the previous site live.

## Adding a video

1. Publish a versioned media release in this repository. Keep the media files outside Git. Include the Full HD download, a web-optimized 720p MP4, a 16:9 WebP poster and the relevant German and English text tracks.
2. Add a `fetch_media` line per streaming asset in the Pages workflow with the release tag, public filename, SHA-256 and optional original filename. Use unique filenames. Preserve `#anthem` and `media/anthem-preview.webp` for the AuraGo README.
3. Copy an `article.film` inside `.video-grid` in `index.html`. Set unique IDs, matching accessible labels, media URLs, duration, download link and size. Add both language entries for the category and description. The shared player binds automatically.
4. Check the direct link, captions, download and keyboard playback on desktop and mobile. Starting another video should pause the first one. Verify the same behavior on the deployed site.

## Desktop tour

- The dock uses the same icon sheet as the app catalog. Keep each `data-pick` paired with a real `data-app` ID. The five-view tour starts on demand, stops on manual selection, on opening the viewer, when hidden or out of view, and respects reduced motion. Check the play control, touch swipes and keyboard navigation.
- Keep the German and English copy, screenshot pairs and app names in sync. The static catalog mirrors the eight categories returned by `desktop.BuiltinApps()` with the Start menu visibility filters and localized desktop names. Update the count with each inventory change. Keep recent additions in `newest` and their actual categories. Search runs entirely in the browser.
- Capture the real desktop in both languages with isolated sample data. Keep credentials, private messages, local paths and real infrastructure out of screenshots. The tour uses 8:5 WebP images. Keep the 1600 × 1000 Mission Control and Agent Chat placement aligned with the two detail crops. Check the Docker Manager crop separately.
- Each catalog row starts with a stable app ID. Capture both languages at 1280 × 800 under `screens/apps/<id>-{de,en}.webp`. Use the same sample-data rules as the tour. The viewer loads only the selected screenshot and follows the current search or category order.
- The app icon sheet is a 10-column capture of the desktop icon renderer, sorted by app ID, with 72 × 72 pixel tiles. Match catalog order to the sheet. Adjust the CSS background proportions and position calculation if the row count changes.
- Run `node --test catalog.test.cjs` from the repository root to check the catalog and its preview files. Before publishing, verify all eleven tour views, every app preview, keyboard and touch navigation, search and categories, mobile layout, installation tabs and video links.

## Credits

The screenshots, gopher and launcher come from [AuraGo](https://github.com/antibyte/AuraGo/tree/f7ce585560bd10044cf2b8d4366d1c463b7fbed6/ui). The same revision supplies [Aurora Glass](https://github.com/antibyte/AuraGo/blob/f7ce585560bd10044cf2b8d4366d1c463b7fbed6/ui/img/wallpapers/aurora_glass.jpg) and the [memory and hardware illustrations](https://github.com/antibyte/AuraGo/tree/f7ce585560bd10044cf2b8d4366d1c463b7fbed6/assets/readme). Keep these images under `screens/` for self-hosted delivery. The icon sheet captures the Fruity desktop artwork. Icon sources and notices include [WhiteSur by Vince Liuice](https://github.com/vinceliuice/WhiteSur-icon-theme/tree/bab5833b5cae200bccb786a2d3d6afa2201e7806), [WhiteSur source files and manifest](https://github.com/antibyte/AuraGo/tree/f7ce585560bd10044cf2b8d4366d1c463b7fbed6/ui/img/whitesur), and [Papirus by the Papirus Development Team](https://github.com/antibyte/AuraGo/tree/f7ce585560bd10044cf2b8d4366d1c463b7fbed6/ui/img/papirus). Those icon themes retain their [GPL-3.0 license](screens/GPL-3.0.txt). See [AuraGo third-party notices](https://github.com/antibyte/AuraGo/blob/main/licences/THIRD_PARTY_NOTICES.md) and the font licenses in `fonts/`.
