@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:wght@400;500;600;700&display=swap');
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --pink-primary: #D4537E;
    --pink-dark: #72243E;
  }
  body {
    @apply bg-white text-gray-900 antialiased;
  }
  * {
    @apply box-border;
  }
}

@layer components {
  .btn-primary {
    @apply bg-pink-400 hover:bg-pink-600 text-white font-semibold px-6 py-3 rounded-full transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 disabled:cursor-not-allowed;
  }
  .btn-outline {
    @apply border-2 border-pink-400 text-pink-400 hover:bg-pink-50 font-semibold px-6 py-3 rounded-full transition-all duration-200;
  }
  .btn-ghost {
    @apply text-gray-600 hover:text-pink-400 font-medium transition-colors;
  }
  .input-field {
    @apply w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-pink-300 focus:border-transparent transition-all;
  }
  .card {
    @apply bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow;
  }
  .section-title {
    @apply font-display text-3xl font-bold text-pink-800 mb-2;
  }
  .badge {
    @apply inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold;
  }
}

.scrollbar-hide::-webkit-scrollbar { display: none; }
.scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
