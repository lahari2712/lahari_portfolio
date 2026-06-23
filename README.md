# 🌌 Banavath Lahari | AI & Data Science Portfolio

Welcome to the official repository of my personal portfolio. This website is a premium, interactive, and fully responsive web application designed to showcase my credentials, projects, certifications, and academic journey as a B.Tech Artificial Intelligence & Data Science student.

Built with a futuristic glassmorphic UI design, slow-floating custom components, and high-performance WebGL 3D background elements.

---

## ✨ Features

- **3D Background Environment:** High-performance, interactive WebGL 3D particle background using the Three.js library, which reacts smoothly to mouse drift.
- **Floating Hero Profile Card:** A glowing, animated profile card with hover states (zoom, slow rotation, and intensive neon glows) presenting my picture.
- **Dynamic Typing Text Effect:** An animated hero subtitle cycling through core specializations (Machine Learning Models, Deep Neural Networks, Data Analysis, etc.).
- **Academic Statistics Grid:** A clean status board highlighting graduation targets, core project numbers, certifications, and programming languages.
- **Interactive Project Mockups:** Built-in agricultural crop leaf spot scan animation overlay displaying image processing coordinates and detection confidence rates.
- **Contact Form Validation:** Client-side mock submission handler including interactive spinner loading states and alert confirmations.
- **Fully Responsive & Smooth Navigation:** Optimized for Desktop, Tablet, and Mobile layouts, featuring active section-link indicators in the header.

---

## 🛠️ Tech Stack

- **Core:** HTML5, Vanilla JavaScript (ES6)
- **Styling:** Vanilla CSS3 (Custom Properties & variables)
- **3D WebGL Rendering:** [Three.js](https://threejs.org/) (Loaded asynchronously via CDN)
- **Icons:** [FontAwesome v6](https://fontawesome.com/)
- **Fonts:** [Google Fonts](https://fonts.google.com/) (Outfit & Fira Code)

---

## 📁 Directory Structure

```text
Nielit/
│
├── index.html          # Main HTML structure and section layout
├── style.css           # Core stylesheet (Design tokens, glassmorphism, responsive grid)
├── main.js            # Animation engines, typing effect, contact form & Three.js canvas particles
├── lahari_img.jpeg     # Profile picture asset
│
└── assets/             # Subfolder containing original assets
    └── lahari_img.jpeg
```

---

## ⚡ Quick Start & Local Run

Since the portfolio utilizes vanilla web components, there is no build process required. To view and run the application locally:

### Option A: Standard Run
Double-click `index.html` to open it directly in any modern web browser.

### Option B: Local Server (Recommended)
Running through a local web server ensures all resources and fonts resolve under standard protocols.
- **VS Code:** Install the **Live Server** extension, open the directory, and click **Go Live**.
- **Python (CLI):** Run `python -m http.server 8000` in the terminal inside the directory, and navigate to `http://localhost:8000`.
- **Node.js (CLI):** Run `npx serve` inside the directory.

---

## ⚙️ Customization Guide

### 🎨 Changing Theme Colors
You can update the colors of the portfolio by editing the CSS variable tokens inside `style.css` at the top of the file under `:root`:

```css
:root {
    --bg-dark: #070716;          /* Deep background */
    --primary: #4e415b;          /* Primary theme color (Purple tone) */
    --primary-light: #bc9a1e;    /* Highlight accent color */
    --secondary: #06b6d4;        /* Secondary color (Cyan tone) */
    --secondary-light: #ee22c2;  /* Glowing accents */
}
```

### 👤 Replacing Your Profile Picture
Replace `lahari_img.jpeg` in the project root with your own portrait photo. For best rendering, use a square aspect-ratio image (1:1).

### 📄 Linking Your Resume / CV
Search for the resume section card or header CTAs in `index.html` and replace the placeholder `#` links with the path to your PDF resume:
```html
<a href="path/to/your_resume.pdf" class="btn btn-primary btn-lg download-btn" download>
    <i class="fa-solid fa-file-arrow-down"></i>
    <span>Download Resume / CV</span>
</a>
```

---

## 🚀 Deployment

The portfolio is lightweight, static, and optimized for immediate cloud hosting:

### GitHub Pages (Free)
1. Push this directory into a public GitHub repository.
2. Navigate to **Settings** > **Pages**.
3. Choose the branch (e.g., `main`) and root folder (`/`), then click **Save**.
4. Your website will be live at `https://<username>.github.io/<repository-name>/`.

### Vercel / Netlify
1. Connect your GitHub account to [Vercel](https://vercel.com) or [Netlify](https://netlify.com).
2. Create a new project, select the repository, and leave build commands empty (since it's a static site).
3. Click **Deploy**.

---

## 🧑‍💻 Author

**Banavath Lahari**
- 🎓 Velagapudi Ramakrishna Siddhartha Engineering College (B.Tech AI & Data Science)
- 📍 Vijayawada, Andhra Pradesh, India
- 📧 banavath.lahari@example.com
