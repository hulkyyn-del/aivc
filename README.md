# Information Verification Club Website

This is a Vite + React single-page website for the Information Verification & Digital Literacy Club.

## Local preview

```bash
npm install
npm run dev
```

Open the local URL shown in Terminal, usually `http://localhost:5173`.

## Production build

```bash
npm run build
npm run preview
```

The build output is generated in the `dist` folder.

## Deploy to GitHub Pages

This project already includes a GitHub Actions workflow at:

```text
.github/workflows/deploy.yml
```

Steps:

1. Create a new GitHub repository.
2. Upload all project files to the repository.
3. Go to **Settings → Pages**.
4. Under **Build and deployment**, set **Source** to **GitHub Actions**.
5. Push the project to the `main` branch.
6. Open the **Actions** tab and wait for the deployment to finish.
7. Your site will be available at one of these addresses:
   - User/organization site: `https://<USERNAME>.github.io/`
   - Project site: `https://<USERNAME>.github.io/<REPO>/`

The `vite.config.js` file automatically sets the correct `base` path during GitHub Pages builds:

- If the repository is named `<USERNAME>.github.io`, it uses `/`.
- Otherwise, it uses `/<REPO>/`.

## Deploy to Vercel

1. Create a GitHub repository and upload this project.
2. Go to Vercel and import the GitHub repository.
3. Use the default Vite settings:
   - Build command: `npm run build`
   - Output directory: `dist`
4. Deploy.

## Notes

- The website component is in `src/App.jsx`.
- The entry file is `src/main.jsx`.
- Tailwind is configured through the Vite plugin in `vite.config.js`.
- Replace the placeholder Google Form / Notion QR section before publishing.
