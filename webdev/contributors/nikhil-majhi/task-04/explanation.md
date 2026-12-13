### Explain what this code do

This task implements a persistent Light/Dark mode toggle using **CSS variables**, the **`data-theme` HTML attribute**, and **`localStorage`**:

1. **CSS Variables (`style.css`):**
   - `:root` defines the default light-mode color variables (`--bg-color`, `--card-bg`, `--text-color`, etc.).
   - `[data-theme="dark"]` overrides those same variables with dark-mode colors when the `data-theme="dark"` attribute is present on `<html>`.
   - No colors are hardcoded in JavaScript—JS only swaps the `data-theme` attribute.

2. **State & Persistence (`script.js`):**
   - On page load, `localStorage.getItem("theme-preference")` checks if the user previously chose `"dark"` and applies it immediately via `applyTheme(...)`.
   - Clicking `#theme-toggle` reads the current `data-theme` attribute, switches between `"light"` and `"dark"`, updates the DOM attribute and button text, and saves the new choice back into `localStorage`.
