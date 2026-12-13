### Explain what this code do

This task implements **Feature 1: Copy to Clipboard** using only Vanilla JavaScript and the built-in **Browser Clipboard API** (`navigator.clipboard.writeText`):

1. **UI (`index.html` & `style.css`):**
   - Provides a `<textarea id="text-input">` for user text, a `<button id="copy-btn">`, and an accessible `<div id="output" role="status" aria-live="polite">` for live status messages.

2. **Clipboard Logic & Edge Cases (`script.js`):**
   - **Empty Input:** Checks `textInput.value.trim()` and shows an error message if nothing was entered.
   - **API Support Check:** Verifies `navigator.clipboard && navigator.clipboard.writeText` before calling it (for older browsers or non-secure contexts).
   - **Async Write & Feedback:** Uses `await navigator.clipboard.writeText(textToCopy)` inside a `try/catch` block, displaying `"Copied to clipboard!"` on success or a clean error message if clipboard permission is denied.
