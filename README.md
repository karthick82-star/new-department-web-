# Department Main Web Code

Repository containing the department website source code, deployment assets, and cPanel configuration.

## Project Structure

```text
├── source/               # React + Vite frontend source code and PHP API
│   ├── src/              # React components, pages, routing, and assets
│   ├── api/              # Backend PHP endpoints (contact, db helpers)
│   ├── package.json      # Dependencies and scripts
│   └── vite.config.js    # Vite configuration
│
├── public_html/          # Production-ready build and assets for cPanel hosting
│   ├── index.html        # Entry HTML
│   ├── assets/           # Bundled JS, CSS, fonts
│   ├── images/           # Department photos and graphics
│   ├── videos/           # Media files
│   ├── documents/        # PDF resources and circulars
│   ├── magazine/         # Department newsletters and publications
│   └── api/              # Production PHP backend & database config
│
├── DEPLOYMENT_GUIDE.md   # Step-by-step instructions for cPanel deployment
└── README.md
```

## Getting Started (Development)

1. Navigate to the `source` directory:
   ```bash
   cd source
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
4. Build for production:
   ```bash
   npm run build
   ```

## Note on Large Media Files

GitHub limits file uploads to 100 MB per file. The following large video files are excluded from this repository and must be copied directly to `public_html/videos/` on the server:
- `campus-infrastructure.mp4` (~206 MB)
- `hero-banner.mp4` (~206 MB)

Refer to [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md) for full cPanel upload and database configuration instructions.
