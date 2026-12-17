# Sumaiya Akter Shraboni: portfolio website

A single-page portfolio in plain HTML, CSS and JavaScript. There is nothing to install or build.

## See it on your computer

Unzip the folder and double-click `index.html`.

## What is in the folder

| File | What it does |
| --- | --- |
| `index.html` | The page: intro, education, skills, leadership, awards, contact |
| `js/content.js` | Research, projects, certificates, courses and volunteering. **Edit this one to add new things** |
| `js/main.js` | The moving light, skill lens, scroll line, fingerprint scanner and CV download |
| `css/style.css` | Colours, fonts and layout. The main blues are at the top, under `:root` |
| `images/` | Portrait, certificate pictures and the CV pages shown on screen |
| `cv/` | The CV file that visitors download |

## Add something new

Open `js/content.js`, copy an entry, change the words and save.

```js
// a new paper, inside research: [ ... ]
{ status: "Published 5 March 2027", title: "Title of the paper",
  note: "Co-author. Journal name.", link: "https://doi.org/..." },

// a new certificate: put the picture in images/ first. size is its width and height
{ title: "Course name", note: "Organisation, date", image: "images/new.webp", size: [1400, 990] },

// a volunteer certificate: add image to the event
{ event: "Event name", by: "Organiser", image: "images/volunteer1.webp" },
```

Every entry needs a comma after its closing `}`, except the last one.

## Change the CV

1. Replace `cv/Sumaiya_Akter_Shraboni_CV.pdf`, keeping the same file name.
2. Replace `images/cv1.webp` and `images/cv2.webp` with pictures of the new pages.

The CV in this folder leaves out the phone number and home address, because the site is public. Do the same when you replace it.

## Put it online free with GitHub Pages

Create an empty **public** repository on github.com first (no README), for example `portfolio`.

### With Git

Run these inside this folder, with your own username:

```bash
git init -b main
git add .
git commit -m "Add portfolio website"
git remote add origin https://github.com/YOUR-USERNAME/portfolio.git
git push -u origin main
```

### Without Git

On the repository page choose **uploading an existing file**, drag in everything inside this folder, and commit.

### Turn the site on

Open **Settings**, then **Pages**. Under **Branch** choose `main` and `/ (root)`, and save. After a few minutes the site is at `https://YOUR-USERNAME.github.io/portfolio/`.

## Save later changes

```bash
git add .
git commit -m "Add new certificate"
git push
```
