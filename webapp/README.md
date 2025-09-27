# Electron TypeScript App

This is an Electron application built with TypeScript.

## Development

### Prerequisites
- Node.js (v16 or higher)
- npm

### Setup
1. Install dependencies:
   ```bash
   npm install
   ```

### Available Scripts

- `npm run build` - Compile TypeScript to JavaScript
- `npm run start` - Build and start the Electron app
- `npm run dev` - Build and start the Electron app (same as start)
- `npm run watch` - Watch for TypeScript changes and recompile

### Project Structure

```
webapp/
├── src/                    # TypeScript source files
│   ├── main.ts            # Main Electron process
│   ├── preload.ts         # Preload script
│   └── types/             # Type definitions
│       └── global.d.ts    # Global type definitions
├── dist/                  # Compiled JavaScript (generated)
├── index.html             # Renderer HTML
├── tsconfig.json          # TypeScript configuration
└── package.json           # Dependencies and scripts
```

### TypeScript Configuration

The project uses TypeScript with strict mode enabled. The configuration is in `tsconfig.json` and compiles TypeScript files from `src/` to `dist/`.

### Development Workflow

1. Make changes to TypeScript files in the `src/` directory
2. Run `npm run build` to compile
3. Run `npm start` to test the application
4. For development, use `npm run watch` to automatically recompile on changes

