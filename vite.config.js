import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const repoName = process.env.GITHUB_REPOSITORY?.split("/")[1];
const ownerName = process.env.GITHUB_REPOSITORY_OWNER;
const isUserOrOrgPage =
  repoName && ownerName && repoName.toLowerCase() === `${ownerName.toLowerCase()}.github.io`;

const base = process.env.GITHUB_PAGES === "true" && repoName && !isUserOrOrgPage
  ? `/${repoName}/`
  : "/";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base,
});
