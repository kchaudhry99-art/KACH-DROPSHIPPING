@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
@import "tailwindcss";

@theme {
  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
  
  /* 8px Spacing System */
  --spacing-1: 0.25rem; /* 4px */
  --spacing-2: 0.5rem;  /* 8px */
  --spacing-3: 0.75rem; /* 12px */
  --spacing-4: 1rem;    /* 16px */
  --spacing-5: 1.25rem; /* 20px */
  --spacing-6: 1.5rem;  /* 24px */
  --spacing-8: 2rem;    /* 32px */
  --spacing-10: 2.5rem; /* 40px */
  --spacing-12: 3rem;   /* 48px */

  /* Design System Colors */
  --color-primary: #0F172A; /* Slate 900 */
  --color-primary-foreground: #FFFFFF;
  
  --color-accent: #2563EB; /* Blue 600 */
  --color-accent-foreground: #FFFFFF;

  --color-success: #10B981; /* Emerald 500 */
  --color-warning: #F59E0B; /* Amber 500 */
  --color-error: #EF4444;   /* Red 500 */
  
  --color-muted: #F1F5F9; /* Slate 100 */
  --color-muted-foreground: #64748B; /* Slate 500 */
  
  --color-border: #E2E8F0; /* Slate 200 */
}

@layer base {
  body {
    @apply font-sans text-primary bg-slate-50 antialiased;
  }
}

/* Custom Scrollbar */
::-webkit-scrollbar {
  width: 6px;
}
::-webkit-scrollbar-track {
  background: transparent;
}
::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 10px;
}
::-webkit-scrollbar-thumb:hover {
  background: #94a3b8;
}
