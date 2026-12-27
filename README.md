# Resume Builder

A browser-based resume editor aimed at developers and software engineers. Fill in your details, move between resume sections, and check the document preview while you work. The project also includes a PDF rendering flow.

![Resume Builder preview](https://github.com/user-attachments/assets/98de8caa-1891-4875-a8c5-5649eddc332c)

## Current features

- A short welcome screen before entering the editor.
- Section-based resume editing.
- A sidebar for moving between sections.
- A live preview that can be shown alongside the editor.
- A separate preview mode for reviewing the finished document.
- PDF rendering using `@react-pdf/renderer`.
- Drag-and-drop utilities are included in the project dependencies.

The app is intended to help organise resume content and produce a document. It does not currently claim to provide a validated ATS score or guarantee that a resume will pass an applicant-tracking system.

## Tech stack

- React 18
- JavaScript
- CSS
- Zustand for state management
- `@react-pdf/renderer` and `pdfjs-dist` for PDF-related work
- `@dnd-kit` for drag-and-drop interactions
- Create React App (`react-scripts`)

## Run locally

You will need Node.js and npm.

```bash
git clone https://github.com/Aryan-shikarwar/resume-builder.git
cd resume-builder
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available scripts

```bash
npm start
npm run build
npm test
```

## Project layout

```text
src/
  components/
    Form/       Resume input sections
    ResumePdf/  Document preview and PDF components
    Sidebar/    Section navigation and editor controls
  helpers/      Shared helper functions
  assets/       Application assets
  App.js        First-visit flow and application entry
  store.js      Shared application state
public/         Static assets
```

## Project provenance

This repository is an adaptation of an existing resume-builder codebase. The inherited HTML template previously displayed the title “Resume~Builder By Alvin”; the browser title is now neutral, but that source history is not a claim of sole authorship. Original third-party notices and any upstream license terms should be retained when redistributing the project.
