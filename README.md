# mzsbulbul.cv

Personal resume/CV website of **Md Ziaus Samad (Bulbul)**, a back-end focused Full Stack Engineer and Google Certified Associate Cloud Engineer based in Bangladesh.

Live site: [mzsbulbul.cv](https://mzsbulbul.cv)

## Features

- Single-page resume: About, Skills, Experience, Projects, Certifications, Education and Contact
- Light and dark theme with an icon toggle; follows the visitor's device setting on first visit and remembers the choice
- Downloadable CV in PDF format
- Responsive layout with a sticky sidebar on desktop and a stacked layout on phones
- Print-friendly styles
- Plain HTML and CSS with a few lines of JavaScript. No framework, no build step, no dependencies

## Project structure

```
.
├── index.html               # The whole site: markup, styles and script
├── logo.jpg                 # Profile photo, used as the logo and favicon
├── Md-Ziaus-Samad-CV.pdf    # CV linked from the download buttons
└── README.md
```

## Run locally

No installation is needed. Open `index.html` in a browser.

To serve it over HTTP instead:

```bash
python3 -m http.server 8000
```

Then visit <http://localhost:8000>.

## Customize

- **Content:** edit the text in `index.html`. Each section is a `<section>` with an `id` that matches the sidebar link.
- **Colors:** change the CSS variables at the top of the `<style>` block. Light colors are in `:root` and dark colors are in `:root[data-theme="dark"]`.
- **Photo:** replace `logo.jpg` with a square image. It is shown as a circle.
- **CV:** replace `Md-Ziaus-Samad-CV.pdf` with the new file, keeping the same file name so the download buttons keep working.

## Deploy

The site is static, so any static host works.

### GitHub Pages

1. Push these files to the root of the repository.
2. In the repository, go to **Settings → Pages** and choose the branch to publish from.
3. Under **Custom domain**, enter `mzsbulbul.cv`.
4. At your domain registrar, point the domain to GitHub Pages as described in the [GitHub Pages documentation](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site).
5. Turn on **Enforce HTTPS** once the certificate is ready.

### Cloudflare Pages or Netlify

Connect the repository, leave the build command empty, and set the publish directory to the repository root.

## Contact

- Email: [mzsbulbul@gmail.com](mailto:mzsbulbul@gmail.com)
- GitHub: [DevZiaus](https://github.com/DevZiaus)
- LinkedIn: [devziaus](https://linkedin.com/in/devziaus)
- Portfolio: [devziaus.tech](https://devziaus.tech)

## License

This is a personal site. The code structure is free to use as inspiration, but please do not reuse the photo, name or CV content.
