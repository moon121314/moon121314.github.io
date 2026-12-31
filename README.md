# Md Kamruzzaman Portfolio

A static portfolio for Md Kamruzzaman (Moon), an early-career Python backend developer with a Computer Science and Engineering degree specializing in Machine Learning. The page highlights current internship work, backend projects, skills, and a longer-term interest in MLOps and AI platform engineering.

## Project files

```text
.
├── index.html                              # Portfolio content and metadata
├── style.css                               # Responsive layout, themes, and visual styles
├── script.js                               # Navigation, theme, copy, and optional enhancements
├── robots.txt                              # Search crawler instructions
├── sitemap.xml                             # Canonical portfolio URL
├── Md_Kamruzzaman_Junior_Python_Developer.pdf
├── profile_pic.jpg                         # Earlier portrait, retained
└── assets/
    ├── favicon.svg
    ├── profile-portrait.jpg                # Current profile and social preview image
    ├── profile.webp                        # Earlier portrait, retained
    └── *.svg                               # Project illustrations
```

## Run locally

There is no build step or package installation. From this project directory, start Python's standard-library static server:

```powershell
py -m http.server 8000
```

Then open <http://localhost:8000/>. Stop the server with `Ctrl+C`.

## Deploy with GitHub Pages

The canonical URL and metadata target <https://moon121314.github.io/>. The intended user site repository is `moon121314.github.io`. This local folder is nested inside an extracted workspace folder and has no Git checkout; use the contents of this folder as the repository root so `index.html` sits at the top level.

1. In the existing `moon121314.github.io` checkout, place the site files at the repository root. Keep unrelated workspace folders and project repositories out.
2. In GitHub, open **Settings → Pages** and choose **Deploy from a branch**, then select `main` and `/(root)` if that matches the repository’s intended publishing branch.
3. After an approved commit and push, confirm the generated site URL is <https://moon121314.github.io/>.
4. Before sharing the published site, check the homepage, CV download, favicon, `robots.txt`, `sitemap.xml`, social preview, and project links in a browser.

Do not select a parent workspace folder that contains this project directory rather than the site files.

## Checks and limitations

- Check JavaScript syntax with `node --check script.js`.
- There is no automated test suite, build pipeline, browser automation setup, or local link checker in this project.
- Project repository and hosted API documentation URLs are authored in the page but require a network check to confirm current availability.
- Browser rendering, keyboard interactions, and responsive layouts require manual browser verification.
- The site makes no application API requests and loads no third-party scripts, fonts, or analytics.
- GitHub Pages does not expose arbitrary response-header configuration in these repository files. A response-header Content Security Policy requires a host or proxy with header controls. A CSP meta policy is possible, but none is included because its script policy must account for the inline theme bootstrap and be tested in a real browser.
- Numerical project claims remain in the downloadable CV pending source or benchmark evidence; the webpage omits the unsupported figures.

## Manual browser QA

Serve the site locally, then check it in Chromium, Firefox, and WebKit if available:

1. Test widths of 320, 375, 390, 768, 1024, 1440, and 1920 pixels. Check horizontal overflow, clipping, image framing, and card spacing.
2. Use only the keyboard to follow the skip link, open and close mobile navigation, move through links and buttons, and expand project details. Confirm every focused control has a visible outline.
3. Toggle both themes, reload to check preference persistence, and check text, links, buttons, tags, and focus colors.
4. Try email copying in a secure context, then deny or remove clipboard access to check the selection fallback.
5. Open the project example and tag popovers, and check navigation highlighting while scrolling.
6. Enable reduced motion and confirm no decorative animation runs. Disable JavaScript and confirm the page content and project details remain available.
7. Check the browser console and Network panel. Confirm there are no failed same-origin assets or unexpected third-party requests, then open each external profile, repository, and API documentation link.

## Career branding recommendations

Keep the same lead position across the CV, LinkedIn, GitHub profile, and this portfolio: **Python Backend Developer**. Present the Machine Learning specialization as an academic strength and MLOps or AI platform engineering as a long-term direction. Keep the internship title, dates, employer, and project descriptions consistent with their source records.

Suggested LinkedIn headline:

> Python Backend Developer | Django, FastAPI, PostgreSQL | Software Engineering Intern at Felna Tech | Machine Learning Background

Suggested LinkedIn About section:

> I’m a Python backend developer and Software Engineering Intern at Felna Tech. I build and maintain REST APIs and backend features with Python, Django, FastAPI, and PostgreSQL, and contribute to existing applications through database integration, query improvements, and production troubleshooting.
>
> I earned a B.Tech in Computer Science and Engineering from Lovely Professional University, specializing in Machine Learning. My current focus is backend engineering; over time, I plan to grow toward MLOps and AI platform engineering by combining that academic background with experience building reliable services.
>
> I’m open to junior Python Backend Engineer opportunities, including international remote roles. I’m especially interested in API and data-backed service work. Contact: kamruzzamanmoon13@gmail.com.

Suggested GitHub profile README opening:

> # Md Kamruzzaman (Moon)
> **Python Backend Developer | Django · FastAPI · PostgreSQL**
>
> Software Engineering Intern at Felna Tech. I build REST APIs and backend features with Python and relational databases. I hold a B.Tech in Computer Science and Engineering with a Machine Learning specialization, and my long-term direction is MLOps and AI platform engineering.
>
> **Selected work:** Factory Traffic Management System (concurrent state updates and recovery); Expense Tracker API (authentication and user-scoped data); ML Expense Platform (model serving and monitoring).
>
> Portfolio: https://moon121314.github.io/ · Email: kamruzzamanmoon13@gmail.com

For the CV, use the same role headline and keep the internship responsibilities and project descriptions aligned with this site. Preserve the CV’s existing achievements and figures as currently documented; add or revise no metrics unless you can support them from project or work records. The PDF was not edited. Its text could not be extracted in this environment, so a line-by-line CV consistency review remains outstanding.
