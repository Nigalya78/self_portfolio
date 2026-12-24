# Nigalya V, portfolio

Next.js and TypeScript. No database or environment variables needed.

## Run it

    npm install
    npm run dev

Open http://localhost:3000

## Change the content

- Text, projects, links and phone number: `data/site.ts`
- Resume: replace `public/Nigalya_V_Resume.pdf` (keep the same file name)
- Project screenshots: `public/projects`. If the new image has a different size, update its `width` and `height` in `data/site.ts`
- Colours: the first lines of `app/globals.css`

## Put it online with Vercel

1. Push this folder to a new GitHub repository.
2. On vercel.com choose Add New, then Project, and import the repository.
3. Press Deploy. The default settings work.
4. To use your own domain, open the project's Settings, then Domains.
