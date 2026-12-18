# LUMEN — Editorial Photography Website Template

Welcome, and merci for choosing LUMEN by ALVOR.

This guide is written for photographers, not programmers. You do not need to know how to code. You only need to replace the example name, photos, texts, prices and contact links with your own, following the steps below in order.

Take your time. Nothing here can break permanently: if something looks wrong, press **Ctrl + Z** (Windows) or **Cmd + Z** (Mac) to undo, save again, and refresh the page.

---

## What you received

Inside the LUMEN folder you will find:

- `index.html` — all the words, photos and sections of your website
- `style.css` — colours, fonts and layout
- `script.js` — animations, gallery filters, lightbox and FAQ
- `README.md` — this guide

You will mostly edit `index.html`. You will touch `style.css` only if you want to change the colours. You do not need to edit `script.js` at all.

---

## Step 1 — See your website

1. Unzip the LUMEN folder on your computer.
2. Double-click `index.html`.

Your website opens in your browser. This is exactly what your visitors will see.

To edit the texts, open `index.html` with a simple text editor. We recommend **Visual Studio Code** (free, from code.visualstudio.com), but Notepad (Windows) or TextEdit (Mac, in plain-text mode) also work.

**Golden rule:** only change the words between the symbols `>` and `<`, and the links inside quotes `"..."`. Do not delete symbols like `<`, `>`, `/` or `"`. They are the structure that holds the page together.

Example:

```html
<h1>Alex Morgan</h1>
```

Change only the name:

```html
<h1>Your Name</h1>
```

Save the file, go back to the browser and refresh the page. Your change appears.

---

## Step 2 — Put your name everywhere

The example photographer is called **Alex Morgan**. Replace that name with yours.

1. Open `index.html` in your editor.
2. Press **Ctrl + F** (Windows) or **Cmd + F** (Mac) and search for `Alex Morgan`.
3. Replace each result with your name or studio name.
4. Also search for `Alex` alone, to catch shorter mentions.
5. Save and refresh the browser.

Do the same with the tagline under the name. Search for `Editorial photography, captured with light and intention` and write your own sentence.

---

## Step 3 — Replace the photos

The demo photos are placeholders from Pexels. Replace them with your own work before publishing.

In `index.html`, each photo looks like this:

```html
<img src="https://images.pexels.com/photos/..." alt="Editorial portrait">
```

You have two options:

**Option A — Use your photo files (recommended)**

1. Create a folder called `images` inside the LUMEN folder.
2. Put your photos inside it, with simple names without spaces or accents, for example `hero.jpg`, `portrait-1.jpg`, `about.jpg`.
3. In `index.html`, replace the long link inside `src="..."` with your file path:

```html
<img src="images/hero.jpg" alt="Editorial portrait by Your Name">
```

**Option B — Use links to photos hosted online**

Replace the link inside `src="..."` with the direct link to your hosted photo.

**Photo tips**

- The big opening photo works best vertical or square, at least 1600 pixels on the long side. Choose an image where the face is not too close to the top edge.
- Gallery photos: around 1200 pixels on the long side is plenty and keeps the site fast.
- Always update the `alt="..."` text with a short description of the photo. It helps Google and visitors who use screen readers.
- Keep file sizes reasonable. If a photo is larger than 1 MB, compress it for free at tinypng.com before using it.

---

## Step 4 — Texts, services and prices

Search in `index.html` for each example text and replace it with yours:

- **About:** search for `I'm Alex Morgan` and write your own presentation. Two or three short paragraphs are perfect.
- **Services:** search for `Editorial`, `Portraits` and `Brands`. Change the service names, descriptions and prices (`From €450`, `From €250`, `From €750`) to your own.
- **Questions (FAQ):** search for `Everything you need to know before booking` and adapt each question and answer to how you work: booking, travel, delivery time and usage rights.

Only replace the words. Keep the symbols around them exactly as they are.

---

## Step 5 — Your contact buttons

At the bottom, the contact section has two buttons: email and Instagram.

1. Search for `hello@example.com` and replace it with your real email. It appears twice: once in the link and once as the visible button text. Replace both.
2. Search for `https://instagram.com/` and replace it with your profile link, for example `https://instagram.com/yourname`.
3. Save and refresh. Click both buttons to test them.

---

## Step 6 — Change the colours (optional)

LUMEN uses four colours, defined in one place at the top of `style.css`. Search for `--` to find them. They look like this:

```css
:root {
  --ivory: #F4EFE7;
  --charcoal: #292629;
  --taupe: #A99B8C;
  --sand: #C3A77D;
}
```

Replace a colour code with your own and the whole website updates. You can find colour codes at htmlcolorcodes.com. Change one colour at a time, save, and refresh to see the result.

If you love the original palette, skip this step. It was designed to feel quiet and editorial.

---

## Step 7 — Title and Google description

Search in `index.html` for `<title>` and replace the text with your name, for example:

```html
<title>Your Name — Photography</title>
```

This is the title shown in the browser tab and on Google. There are also description tags nearby for Google and social sharing. Replace the example texts with your name, city and specialty.

---

## Step 8 — Publish your website for free

The easiest way is Netlify Drop. No code, no server.

1. Go to **app.netlify.com/drop**.
2. Drag your whole LUMEN folder onto the page.
3. Wait a few seconds. Your website is online with a free address.

You can later connect your own domain, such as `yourname.com`, in the Netlify settings. Vercel and GitHub Pages also work if you prefer them.

**Important:** publish the folder, not the zip file. If you used your own photo files, make sure the `images` folder is inside the LUMEN folder before dragging it.

---

## Final checklist

Before sharing your website, check:

- [ ] My name replaced Alex Morgan everywhere
- [ ] Opening photo is mine and looks good on phone and computer
- [ ] Gallery photos are mine, with descriptions in `alt`
- [ ] About text sounds like me
- [ ] Services and prices are mine
- [ ] FAQ answers match how I work
- [ ] Email button opens my real email
- [ ] Instagram button opens my profile
- [ ] Browser tab title shows my name
- [ ] I opened the published site on my phone and scrolled through everything

---

## Licence

One purchase covers one website, personal or commercial. Please do not resell, share or redistribute the template files. Demo photos are placeholders from Pexels and must be replaced with your own work.

---

## Need help?

If you get stuck, take a screenshot of the part that is not working and contact ALVOR through the shop page where you bought LUMEN. Tell us which step of this guide you are on. We will help you finish.

Designed in Brussels for photographers across Europe. Merci.

**ALVOR**
