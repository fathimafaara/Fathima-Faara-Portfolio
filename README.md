# Fathima Faara — Personal Portfolio Website

A clean, responsive, beginner-friendly static portfolio website built with **HTML5**, **CSS3**, and **Vanilla JavaScript** (no frameworks, libraries, or backend required).

---

## Folder Structure

```text
portfolio/
├── index.html          # Main website content and structure
├── css/
│   └── style.css       # Colour palette, layout, typography, and responsive styles
├── js/
│   └── script.js       # Navigation, modals, lightbox, CV check, and form validation
├── images/             # Place your profile photo, certificates, and project screenshots here
├── assets/             # Place your CV.pdf file here
└── README.md           # Beginner-friendly editing and deployment guide
```

---

## Step-by-Step Maintenance Guide

### 1. How to Open the Website
1. Download or open the project folder on your computer.
2. Double-click **`index.html`** to open it directly in any web browser (Google Chrome, Microsoft Edge, Firefox, or Safari).
3. *(Optional)* If you use VS Code, you can also right-click `index.html` and choose **Open with Live Server** to test CV downloads and automatic refreshes while editing.

---

### 2. How to Replace Your Profile Photo
1. Prepare your portrait photograph (`.jpg` or `.png`, ideally square or 4:5 vertical).
2. Rename the file to **`profile.jpg`**.
3. Place it inside the **`images/`** folder (`images/profile.jpg`).
4. Refresh the website in your browser. The placeholder will automatically be replaced by your real photo with the same frame size and layout.

---

### 3. How to Add New Certificate Images
1. Save your certificate image inside the **`images/`** folder (for example: `images/certificate-cloud-basics.jpg`).
   - Current certificate filenames used by the site:
     - `images/certificate-python-beginners.jpg`
     - `images/certificate-python-programming.jpg`
     - `images/certificate-networking-basics.jpg`
2. To **replace** an existing certificate image, simply save your file using the exact filename above inside `images/`.
3. To **add a new certificate card**, open `index.html`, find the `<!-- 6. CERTIFICATES AND ACHIEVEMENTS SECTION -->` comment, copy one `<article class="card certificate-card"> ... </article>` block, paste it below the others, and update:
   - `data-cert-title="Your Certificate Title"`
   - `data-cert-issuer="Issuing Institution"`
   - `data-cert-image="images/your-new-certificate.jpg"`
   - The `<img>` `src` and `alt` text, plus the `<h3>` title and `<p>` institution name.
   - The enlarged lightbox viewer will work automatically for your new card.

---

### 4. How to Replace Your CV PDF
1. Export your latest CV as a **PDF** file.
2. Rename the file to **`CV.pdf`** (capital `CV`, lowercase `.pdf`).
3. Place it inside the **`assets/`** folder (`assets/CV.pdf`).
4. All **Download CV** buttons (in the Hero section and Resume section) will automatically download your updated PDF. If `assets/CV.pdf` is not present, the website safely displays `"CV will be available soon."` instead of showing a broken link.
5. Also remember to update the text inside the Resume section of `index.html` (`<!-- 9. RESUME SECTION -->`) if you add new degrees, projects, or skills.

---

### 5. How to Add a New Project
1. *(Optional)* Save a screenshot of your project inside **`images/`** (for example: `images/project-cloud-lab.jpg`).
2. Open `index.html` and locate `<!-- 5. ACADEMIC PROJECTS SECTION -->`.
3. Copy one complete `<article class="card project-card"> ... </article>` block and paste it inside `<div class="projects-grid">`.
4. Update these details in your new card:
   - `data-project-type="software"` (or `"hardware"`)
   - `data-project-title`, `data-project-category`, `data-project-tech`, `data-project-description`, `data-project-image`, and `data-project-github` (leave `""` if there is no repository link).
   - Update the visible `<img>`, `<p class="meta-line">`, `<h3 class="card-title">`, `<p class="card-text">`, and GitHub link inside the card.
5. The **View Details** popup modal will automatically display your new project's information.

---

### 6. How to Edit Project Descriptions
1. Open `index.html` in a text editor (Notepad, VS Code, etc.).
2. Scroll to `<!-- 5. ACADEMIC PROJECTS SECTION -->`.
3. Update the description in **both** places for that project:
   - Inside `data-project-description="..."` (used by the **View Details** popup).
   - Inside `<p class="card-text">...</p>` (shown directly on the project card).
4. Save `index.html` and refresh your browser.

---

### 7. How to Update Contact Information
1. Open `index.html`.
2. Update your email, LinkedIn URL, GitHub URL, or location in these places:
   - **Hero section** (`<!-- 1. HOME / HERO SECTION -->`)
   - **Resume section** (`<!-- 9. RESUME SECTION -->`)
   - **Contact section** (`<!-- 10. CONTACT SECTION -->`)
   - **Footer** (`<!-- ENHANCED PROFESSIONAL FOOTER -->`)
3. Make sure external links keep `target="_blank"` and `rel="noopener noreferrer"`, and email links use `mailto:your-email@example.com`.

---

### 8. How to Change Website Colours
1. Open **`css/style.css`**.
2. At the very top of the file, look for `:root { ... }`:
   ```css
   :root {
     --primary-color: #2F4156;
     --secondary-color: #567C8D;
     --light-blue: #C8D9E6;
     --background-color: #F5EFEB;
     --white-color: #FFFFFF;
     --text-color: #2F4156;
   }
   ```
3. Change any hex colour code (for example, `#567C8D`) to your preferred colour, save the file, and refresh the browser. The whole website updates automatically.

---

### 9. How to Add New Skills
1. Open `index.html` and scroll to `<!-- 4. TECHNICAL SKILLS SECTION -->` (or `<!-- 7. SOFT SKILLS SECTION -->`).
2. To add a technical skill inside an existing category, copy one line like:
   ```html
   <li class="skill-item"><span class="skill-name">Linux</span><span class="skill-level">Learning</span></li>
   ```
   and paste it inside the `<ul class="skill-list">` of that category.
3. To add an entire new skill category, copy one `<article class="card skill-card"> ... </article>` block and update its heading and list items.
4. *(Optional)* Also list key new skills inside `<!-- 9. RESUME SECTION -->`.

---

### 10. How to Upload the Updated Website to GitHub
1. Create a free account at [https://github.com](https://github.com) if you have not already.
2. Create a new public repository (for example, `portfolio` or `fathimafaara.github.io`).
3. Upload your files (`index.html`, `README.md`, and the `css/`, `js/`, `images/`, and `assets/` folders) either via **Add file → Upload files** on GitHub or using Git in your terminal:
   ```bash
   git add .
   git commit -m "Update portfolio website"
   git push origin main
   ```
4. To publish your site for free using **GitHub Pages**:
   - Go to your repository on GitHub → **Settings** → **Pages**.
   - Under **Build and deployment → Source**, choose **Deploy from a branch**.
   - Select the **`main`** branch and **`/ (root)`** folder, then click **Save**.
   - After a minute or two, GitHub will provide your live portfolio website URL.
