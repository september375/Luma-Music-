# Luma Music website

Open index.html in a browser. No installation or build step is required.

To publish alongside the app, copy these files into the repository's docs folder, keeping its existing files. Enable GitHub Pages from main and /docs under Settings → Pages. Alternatively, place the site in a separate static hosting repository at its root.

Edit index.html for text and links, style.css for layout, and app.js for the screenshot viewer and navigation. The desktop and Android previews are browser captures of the Luma interface with fictional tracks and original sample covers. They do not verify playback on physical devices.

Windows and Android downloads use the public GitHub release at https://github.com/september375/Luma-Music/releases/tag/v1.0. No local installer files are needed. For a future release update the direct links, version label, file sizes and SHA256SUMS data in index.html. The main button reads its URL from the platform links.

The Luma logo is from the app. Manrope, Instrument Serif and Lucide licenses accompany the site. GitHub's mark identifies the linked service.

Support uses the public GitHub Issues API. GitHub handles sign-in, submissions and comments. The site reads [Support] threads or issues labeled question among the 100 most recently updated issues and pull requests. It loads up to 100 replies per expanded thread. No tokens or secrets are needed. Visitors can go to GitHub directly if the API is rate limited.

The 64-bit button checks v1.0 for an uploaded Luma64.apk on each page load. Until GitHub completes the upload it remains disabled. After a successful upload, Android's main button links directly to that file. The 32-bit option remains in All downloads.
