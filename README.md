# Chunyue's Personal Site

## 🚀 Tech Stack

- **Framework:** [Next.js](https://nextjs.org/) (App Router)
- **Frontend Library:** [React 19](https://react.dev/)
- **Styling:** [Tailwind CSS 4](https://tailwindcss.com/)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Icons:** [React Icons](https://react-icons.github.io/react-icons/)

## 📝 Project Structure

The project follows a modular architecture for better maintainability and scalability:

- **`src/app/`**: Next.js App Router pages, layouts, and global styles.
- **`src/components/`**: Categorized React components:
  - `ui/`: Reusable UI elements such as NameCard.
  - `sections/`: Main page sections (AboutMe, Blogs, EmploymentHistory, Skills).
- **`src/content/blog/`**: Self-hosted articles.
- **`src/data/`**: Blog registry and other site data.
- **`src/types/`**: Centralized TypeScript interfaces and types.
- **`public/`**: Static assets like profile images and icons.

## Publishing a blog post

1. Add a TSX file under `src/content/blog/`. Follow the NUMA project example by exporting `metadata` and a default component for the article body.
2. Register the component and its metadata in `src/data/BlogEntry.tsx`. Use a unique URL slug and a date in `YYYY-MM-DD` format.
3. Run `npm run dev` and preview the index at `/blog` and the article at `/blog/<slug>`.

The production build pre-renders registered articles. Set `bucket` to one of the four categories in `src/types/blog.ts` for browsing on `/blog`. Set `pillarTag` to `HPC`, `Distributed Systems`, or `Observability` to include the post in the corresponding homepage pillar's `/blog?tag=...` view. Any images or downloads can be kept under `public/` and served by the same site.

## 📄 License

This project is licensed under the MIT License.
