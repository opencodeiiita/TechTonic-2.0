// TODO 1: Select the toggle button from the DOM
const themeToggleBtn = document.getElementById("theme-toggle");

// TODO 2: Decide a key name to store theme preference in localStorage
const THEME_STORAGE_KEY = "theme-preference";

/**
 * Apply the given theme ("light" or "dark") to the document root
 * and update the toggle button text to reflect the next action.
 */
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  themeToggleBtn.textContent =
    theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode";
}

// TODO 3: On page load,
//         - Read the saved theme from localStorage
//         - If the theme is "dark", apply it to the document
const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
if (savedTheme === "dark") {
  applyTheme("dark");
} else {
  applyTheme("light");
}

// TODO 4: Add a click event listener to the toggle button
themeToggleBtn.addEventListener("click", () => {
  // TODO 5: Inside the click handler,
  //         - Check the current theme
  //         - Toggle between light and dark
  //         - Update the DOM (hint: data-theme attribute)
  //         - Save the new preference in localStorage
  const currentTheme = document.documentElement.getAttribute("data-theme");
  const nextTheme = currentTheme === "dark" ? "light" : "dark";

  applyTheme(nextTheme);
  localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
});
