# bit3000 - A Minimalist Dev Blog

A clean, minimalist blog built with Astro, Tailwind CSS, and optimized for GitHub Pages deployment.

## ✨ Features

- 🚀 **Astro** - Modern static site generator
- 🎨 **Tailwind CSS** - Utility-first CSS framework
- 📝 **Markdown** - Write blog posts in markdown
- � **Responsive** - Mobile-friendly design
- ⚡ **Fast** - Optimized for performance
- 🔍 **SEO Ready** - Meta tags and structured data
- 📦 **GitHub Pages** - Automated deployment

## 🚀 Project Structure

```text
/
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Actions workflow
├── public/
├── src/
│   ├── components/
│   │   └── BlogCard.astro      # Blog post card component
│   ├── content/
│   │   ├── blog/               # Blog posts (markdown)
│   │   └── config.ts           # Content collection config
│   ├── layouts/
│   │   ├── Layout.astro        # Base layout
│   │   └── BlogPost.astro      # Blog post layout
│   ├── pages/
│   │   ├── index.astro         # Homepage
│   │   ├── blog.astro          # Blog listing
│   │   └── blog/
│   │       └── [slug].astro    # Dynamic blog post pages
│   └── styles/
│       └── global.css          # Global styles
├── astro.config.mjs            # Astro configuration
├── tailwind.config.js          # Tailwind configuration
└── package.json
```

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `pnpm install`             | Installs dependencies                            |
| `pnpm dev`             | Starts local dev server at `localhost:4321`      |
| `pnpm build`           | Build your production site to `./dist/`          |
| `pnpm preview`         | Preview your build locally, before deploying     |
| `pnpm astro ...`       | Run CLI commands like `astro add`, `astro check` |

## 🚀 GitHub Pages Deployment

This project is configured for automatic deployment to GitHub Pages using GitHub Actions.

### Setup Instructions:

1. **Update Astro Configuration:**
   - Edit `astro.config.mjs`
   - Replace `USERNAME` with your GitHub username
   - Replace `REPOSITORY_NAME` with your repository name

   ```javascript
   export default defineConfig({
     site: 'https://your-username.github.io',
     base: '/your-repository-name',
     // ... other config
   });
   ```

2. **Enable GitHub Pages:**
   - Go to your repository Settings
   - Navigate to "Pages" in the sidebar
   - Under "Source", select "GitHub Actions"

3. **Push to Main Branch:**
   - The workflow will automatically trigger on pushes to `main`
   - Your site will be deployed to `https://your-username.github.io/your-repository-name`

### Manual Deployment:
You can also trigger deployment manually from the Actions tab in your GitHub repository.

## ✍️ Writing Blog Posts

Create new blog posts by adding markdown files to `src/content/blog/`:

```markdown
---
title: 'Your Post Title'
description: 'A brief description of your post'
pubDate: 2025-01-01
tags: ['tag1', 'tag2']
---

# Your Post Content

Write your blog post content here using markdown...
```

## 🎨 Customization

- **Colors**: Edit the Tailwind configuration in `tailwind.config.js`
- **Typography**: Modify the prose styles in the Tailwind config
- **Layout**: Update components in `src/layouts/` and `src/components/`
- **Styles**: Add custom CSS to `src/styles/global.css`

## 📝 License

This project is open source and available under the [MIT License](LICENSE).
