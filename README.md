![License](https://img.shields.io/github/license/vaibhav-vinayak/parsejson)
![Repo Size](https://img.shields.io/github/repo-size/vaibhav-vinayak/parsejson)
![Stars](https://img.shields.io/github/stars/vaibhav-vinayak/parsejson)

# JSON Viewer & Formatter Online

⭐ If you find this project useful, consider giving it a star on GitHub.

A **fast, privacy-focused and ad-free JSON viewer and formatter** that runs entirely in your browser.

Beautify, validate, and explore complex JSON structures instantly with an **interactive tree interface**.  
No data leaves your device — everything is processed locally.

---

🚀 **Live Demo:** [https://parsejson.pages.dev](https://parsejson.pages.dev)

## Preview

![JSON Viewer Screenshot](./public/ss-desk.png)

---

## Why This Project Exists

Many online JSON viewers are cluttered with ads, trackers, and unnecessary UI.  
This project was built to provide a **clean, fast, and completely ad-free JSON viewer** for developers.

Key goals:

- Zero ads
- No trackers
- Fast loading
- Works offline (PWA)
- Local-only JSON processing

---

## Features

### ⚡ Lightning Fast

Instantly parse and format JSON without server requests.

### 🔒 Privacy First

All processing happens **locally in your browser**. Your JSON data is never uploaded.

### 🌳 Interactive Tree Viewer

Expand and collapse nested objects and arrays to easily explore large JSON structures.

### 🎨 Syntax Highlighting

Readable colors for:

- strings
- numbers
- booleans
- null
- keys

### 🧹 JSON Beautifier

Automatically format messy JSON into clean, readable indentation.

### 📱 Progressive Web App (PWA)

Install the tool as a standalone app and **use it offline**.

### 💻 Developer Friendly

Built using a modern frontend stack with **TypeScript support**.

---

## How It Works

1. Paste your raw JSON into the editor.
2. The viewer instantly parses it into a tree structure.
3. Expand or collapse nodes to explore the data.
4. Click **Beautify** to format the JSON.

---

## Tech Stack

- React
- TypeScript
- Vite
- PWA (Service Worker)
- JSON parsing via native JavaScript

---

## Project Structure

```
parsejson/
├── public/
│   ├── favicon.svg
│   ├── icon-192.png
│   ├── icon-512.png
│   ├── manifest.json
│   ├── privacy.html
│   ├── robots.txt
│   ├── sitemap.xml
│   ├── sw.js
│   └── terms.html
├── src/
│   ├── App.tsx
│   ├── main.tsx
│   └── main.png
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── pnpm-lock.yaml
├── README.md
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```

---

## Progressive Web App

This project includes full **PWA support**.

Features include:

- Offline usage
- Installable on desktop and mobile
- Cached assets via Service Worker
- Standalone app mode

Cached assets include:

```
index.html
```

Additional files are cached dynamically.

---

## SEO Optimization

The project includes built-in SEO improvements:

- Meta descriptions
- Open Graph tags
- Canonical URL
- Structured data (`schema.org`)
- HowTo rich snippet
- WebApplication schema

These help the site rank for:

- json parser
- json viewer
- json tree viewer
- json formatter
- beautify json online

---

## Installation

### Clone the repository:

```bash
git clone https://github.com/vaibhav-vinayak/parsejson.git
```

### Navigate into the project:

```bash
cd parsejson
```

### Install dependencies:

```bash
pnpm install
```

### Run the development server:

```bash
pnpm run dev
```

### Build for production:

```bash
pnpm run build
```

## Service Worker

The service worker provides:

- Asset caching
- Offline navigation
- Dynamic request caching

### Cache name:

```
parse-json-v1
```

## Manifest Configuration

The PWA manifest defines:

```yaml
name: JSON Tree Viewer
short_name: JSONView
display: standalone
theme_color: #0d1117
background_color: #0d1117
icons:
  - src: icon-192.png
    sizes: 192x192
    type: image/png
  - src: icon-512.png
    sizes: 512x512
    type: image/png
```

## Browser Support

Works in all modern browsers:

- Chrome
- Edge
- Firefox
- Safari
- Brave

PWA installation supported on:

- Chrome
- Edge
- Android browsers

## Use Cases

Developers use this tool to:

- Debug API responses
- Visualize nested JSON
- Format JSON for readability
- Explore complex objects
- Validate JSON structure

## Security

- No external APIs
- No data collection
- No server processing
- Fully client-side

Your JSON never leaves your browser.

## Contributing

Contributions are welcome.

If you'd like to improve the project:

1. Fork the repository
2. Create a new branch
3. Commit your changes
4. Open a pull request

## License

MIT License

You are free to use, modify, and distribute this project.

## Author Notes

Built for developers who need a fast, simple, and private JSON viewer.
