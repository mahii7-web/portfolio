# Mahilesh S – Portfolio website

A plain HTML, CSS and JavaScript site. No build step, no installs.

## Change your content
Open `js/data.js`. Your name, about text, projects, skills and links all live there.
- Add a project: copy one block inside `projects` and edit it.
- Add a live demo button: paste the URL into that project's `live: ""`.
- Add a skill: add a name to the list inside `skills`.

Save the file and refresh the page.

## See it on your computer
Double-click `index.html`, or run `python -m http.server 8000` in this folder and open http://localhost:8000.

## Put it online for free (Vercel, since you already use it)
1. Create a GitHub repository (for example `portfolio`) and upload all these files.
2. Go to vercel.com, choose Add New > Project, and import that repository.
3. Framework Preset: Other. Leave the build command empty. Click Deploy.

Every time you edit `js/data.js` on GitHub and commit, Vercel updates your site automatically.
Alternatives: GitHub Pages (Settings > Pages) or Netlify drag-and-drop.

## Files
- `index.html` page structure
- `css/style.css` colours, fonts, layout
- `js/data.js` YOUR CONTENT (edit this one)
- `js/main.js` filters, theme switch, hero animation
