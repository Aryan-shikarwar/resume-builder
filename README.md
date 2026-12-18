# Resume Builder

A React application for creating and exporting structured resumes. The project focuses on an editable resume-building experience with reusable sections and PDF output.

## Technology

- React 18 and Create React App
- Zustand for client-side state
- `@react-pdf/renderer` and `file-saver` for document export
- dnd-kit packages for drag-and-drop interactions
- React Icons

## Run locally

Requirements: Node.js and npm.

```bash
git clone https://github.com/Aryan-shikarwar/resume-builder.git
cd resume-builder
npm ci
npm start
```

Create a production build:

```bash
npm run build
```

Run the test suite:

```bash
npm test
```

## Project notes

This repository is a client-side resume builder. It does not claim to provide a validated ATS score or guarantee that a resume will pass an applicant tracking system. ATS compatibility depends on document structure, content, and the target employer's parsing system.

## Maintainer

Aryan Kumar — [GitHub](https://github.com/Aryan-shikarwar)
