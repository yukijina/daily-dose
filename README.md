# Daily Dose

Explore common dietary supplements and sort yours into a morning and evening routine.
Built with Next.js and React. There is no database: routines are saved in the browser's localStorage.

Live site: https://daily-dose-vert.vercel.app/

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

- `lib/supplements.ts`: the supplement list. Add or edit entries here.
- `lib/articles.ts`: the articles. Their images are in `public/articles/`.
- `lib/quiz.ts`: the quiz questions, answers and explanations.
- `lib/foods.ts`: the foods, their nutrients and sources. Their images are in `public/foods/`.
- `lib/pairings.ts`: which supplements go together, plus the check of the saved routine. Each pair links its source.
- `lib/routine.ts`: saves the routine and daily ticks.
- `components/`: catalog, cards and routine trays.
- `app/globals.css`: colors and styles.

The supplement information is general education, not medical advice.
