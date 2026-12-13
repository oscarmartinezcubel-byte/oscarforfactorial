# Becoming Factorial’s Chief of Staff

An interactive application by Oscar Martinez Cubel. Version 7 contains six chapters and 26 screens, including the cover and closing scene.

## Open on your computer

Extract the ZIP, leave the folders together and open index.html in Chrome, Safari, Firefox or Edge. Press **Start**, then use **Next** and **Back** or the left and right arrow keys. Each press moves one scene. Scrolling leaves your place in the story unchanged. **Replay** brings you back to the opening. Reloading the tab keeps your place in supported browsers. Focus a skill name, hover over it or tap it for context. Escape dismisses the explanation.

No installation, external libraries, sign-in or build step is required. Links to other websites need internet access. The envelope and **Let’s talk** open the visitor’s email app. The last button on the closing screen links to WhatsApp. Each visitor chooses whether to send a message. LinkedIn and the local CV are also available beside Oscar’s name throughout the story.

## Publish with GitHub Pages

1. Create a repository. On GitHub Free, use a public repository for Pages. Review the PDF, email address and WhatsApp number first, as visitors will be able to access them.
2. Upload the extracted files and the assets folder to the root of the main branch. Make sure index.html sits directly at the root. You can omit this README.
3. Go to Settings → Pages → Build and deployment. Choose **Deploy from a branch**, then **main** and **/(root)**. Click **Save**.
4. When the deployment has finished, open **Visit site** in Pages. Check the last screen’s CV link, then test the published URL on a phone before sharing.

[GitHub Pages publishing guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Edit the experience

- index.html holds the opening text and page structure.
- story.js holds the exact links, skill explanations, chapters, scene dialogue, outfits, gains and Drive entries. Set an entry’s gain in multiples of 0.5. Experience and Drive are stored separately. In scenes with a gain, keep the focus phrase as an exact excerpt of the dialogue. It marks where the points animation begins.
- art.js draws Oscar, the football, the map, the meetup, promotion celebrations, Jordi’s high five and the rest of the scenery on an SVG grid.
- script.js connects scene positions, interactions, special screens and the five skill bars.
- styles.css holds the palette, typography, mobile layouts and motion settings. The site respects the system preference for reduced motion. The highlighted phrases and the point gains remain visible in either mode.
- assets contains the logos, favicon, Inter fonts with their license and the public copy of the CV. To update the CV, replace assets/documents/oscar-martinez-cv.pdf with a PDF of the same name.

The site asks search engines to avoid indexing it. Anyone with the URL can still open a public deployment.
