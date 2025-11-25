# Welcome to your Lovable project

## Project info

**URL**: https://lovable.dev/projects/7fb1d63f-f749-4578-9be5-6ea22c2f4029

## How can I edit this code?

There are several ways of editing your application.

**Use Lovable**

Simply visit the [Lovable Project](https://lovable.dev/projects/7fb1d63f-f749-4578-9be5-6ea22c2f4029) and start prompting.

Changes made via Lovable will be committed automatically to this repo.

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes. Pushed changes will also be reflected in Lovable.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## How can I deploy this project?

### Deploying with Vercel

The repo already includes a `vercel.json` that tells Vercel to run `npm install`, `npm run build`, and serve the generated `dist` directory with the Vite adapter. To deploy:

1. Install the Vercel CLI if you have not already: `npm i -g vercel`.
2. Authenticate the CLI: `vercel login` (this opens a browser window).
3. From the project root run `vercel` the first time to create/link a project. Accept the detected settings (framework: Vite, build command: `npm run build`, output: `dist`). This creates the preview deployment and stores the project/link metadata in `.vercel`.
4. Deploy to production anytime with `vercel --prod`.

Vercel will re-use the saved settings on every deploy. If you set environment variables in the Vercel dashboard, they will be available during `npm run build`.

### Deploying with Lovable

You can also open [Lovable](https://lovable.dev/projects/7fb1d63f-f749-4578-9be5-6ea22c2f4029) and click Share → Publish for a quick Lovable-hosted preview.

## Can I connect a custom domain to my Lovable project?

Yes, you can!

To connect a domain, navigate to Project > Settings > Domains and click Connect Domain.

Read more here: [Setting up a custom domain](https://docs.lovable.dev/features/custom-domain#custom-domain)
