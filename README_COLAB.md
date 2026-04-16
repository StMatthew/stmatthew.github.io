# Matthew Portfolio Package

Updated multi-page personal portfolio for **Matthew S. Reniva**.

## Included files

- `index.html` — main homepage
- `projects.html` — full projects page
- `certifications.html` — full certifications page
- `style.css` — shared styling for all pages
- `script.js` — shared interactions, theme toggle, and data-driven rendering
- `assets/images/` — profile and project images
- `CV_Matthew_Reniva_Immediate_Start.pdf` — downloadable CV

## Features included

- Dark mode and light mode toggle
- Theme saved in `localStorage`
- Recent Projects section with `View All`
- Recent Certifications section with `View All`
- Recommendations / Testimonials section
- Speaking availability section
- Membership card embed section
- Responsive layout and animated cards
- Easy-to-edit project, testimonial, and certification data in `script.js`

## Quick local test in Google Colab

```python
%cd /content/matthew_portfolio_package
!python -m http.server 8000
```

Then open the forwarded port or public Colab tunnel URL.

## Deployment-ready

You can deploy this directly to:

- Cloudflare Pages
- Netlify
- Vercel
- GitHub Pages

## Editing tips

### Update project cards
Edit the `projectData` array inside `script.js`.

### Update certifications
Edit the `certificationData` array inside `script.js`.

### Update testimonials
Edit the `testimonialData` array inside `script.js`.

### Replace project images
Keep the same filenames inside `assets/images/projects/` or update the file paths in `script.js`.

### Replace the membership embed
Edit the iframe block in `index.html` under the **Professional Community** section.
