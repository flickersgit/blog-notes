# Notes - Apple Notes Style Blog

A clean, minimalist blog inspired by the Apple Notes aesthetic.

## Features

- 📝 Apple Notes-inspired design
- 🌓 Automatic dark mode support
- 📱 Fully responsive
- ⚡ Fast and lightweight (vanilla JS, no frameworks)
- 🎨 Clean typography and spacing
- 🔍 Hash-based routing for GitHub Pages

## Live Demo

Visit the blog at: [https://flickersgit.github.io/blog-notes/](https://flickersgit.github.io/blog-notes/)

## Local Development

Simply open `index.html` in your browser. No build step required!

## Adding New Posts

Edit `posts/posts.json` and add a new post object:

```json
{
    "id": "unique-post-id",
    "title": "Your Post Title",
    "date": "2026-01-01",
    "preview": "A short preview text",
    "content": "<p>Your post content in HTML</p>"
}
```

## Project Structure

```
blog-notes/
├── index.html          # Main page
├── css/
│   └── style.css      # Apple Notes styling
├── js/
│   └── app.js         # Blog functionality
├── posts/
│   └── posts.json     # Blog posts data
└── README.md
```

## Design Philosophy

This blog embraces:
- **Minimalism** - Only the essentials
- **Readability** - System fonts, comfortable spacing
- **Performance** - No frameworks, instant loading
- **Simplicity** - Clean code, easy to maintain

## Tech Stack

- HTML5
- CSS3 (Custom Properties for theming)
- Vanilla JavaScript (ES6+)
- JSON for data storage

## Browser Support

Works in all modern browsers with CSS custom properties and ES6 support.

## License

MIT License - Feel free to use this for your own blog!
