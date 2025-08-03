# PDF Generator Application

This is a simple Next.js application that allows users to enter their personal details into a form, preview them, and download the information as a PDF file.

## Tech Stack

* **Framework:** [Next.js](https://nextjs.org/)
* **Language:** [TypeScript](https://www.typescriptlang.org/)
* **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
* **UI Components:** [shadcn/ui](https://ui.shadcn.com/)
* **Form Management:** [React Hook Form](https://react-hook-form.com/)
* **Schema Validation:** [Zod](https://zod.dev/)
* **PDF Generation:** [jsPDF](https://github.com/parallax/jsPDF)
* **Animations:** [Framer Motion](https://www.framer.com/motion/)

## Features

* **User Detail Form:** A clean and simple form to collect user information (Name, Email, Phone, Position, Description).
* **Input Validation:** Real-time form validation to ensure data integrity.
* **Live Preview:** Users can preview their details in a structured layout before downloading.
* **PDF Download:** One-click PDF generation and download.
* **Modular & Reusable Components:** The codebase is structured following best practices for readability and maintainability.
* **Modern Styling:** Utilizes the latest CSS-first approach of Tailwind CSS v4 for theming.

## Folder Structure

The project follows a standard Next.js App Router structure, with a focus on modularity.

```
/
├── app/
│   ├── globals.css         # Global styles and Tailwind CSS v4 theme configuration
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Home page (Form)
│   └── preview/
│       └── page.tsx        # Preview page
├── components/
│   ├── ui/                 # shadcn/ui components (Button, Card, Input, etc.)
│   ├── UserDetailForm.tsx  # The main form component
│   └── UserDetailPreview.tsx # The preview component
├── lib/
│   ├── pdf.ts              # Utility for PDF generation
│   ├── schema.ts           # Zod schema for form validation
│   └── utils.ts            # Utility functions (e.g., cn for Tailwind classes)
├── public/                 # Public assets (icons, images)
├── package.json
└── tailwind.config.ts      # Minimal Tailwind config for v4
```

## Getting Started

Follow these steps to get the project running on your local machine.

### Prerequisites

* Node.js (v18.x or later)
* npm, yarn, or pnpm

### Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/Rishi-0007/pdf-gen-assignment.git
    ```
2.  Navigate to the project directory:
    ```bash
    cd pdf-gen-assignment
    ```
3.  Install the dependencies:
    ```bash
    npm install
    ```

### Running the Development Server

To start the development server, run the following command:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.
