/*
  TASK: Choose ONE browser API feature to implement
  Chosen Feature: 1. Copy-to-Clipboard -> Clipboard API (navigator.clipboard.writeText)
*/

// TODO 1 & 2: Selected Copy-to-Clipboard using the built-in Clipboard API

// TODO 3: Select required DOM elements
const textInput = document.getElementById("text-input");
const copyBtn = document.getElementById("copy-btn");
const outputDiv = document.getElementById("output");

/**
 * Display feedback in the #output element with a status class ("success" or "error").
 */
function showStatus(message, statusType) {
  outputDiv.textContent = message;
  outputDiv.className = statusType;
}

// TODO 4: Attach click event listener to the Copy button
copyBtn.addEventListener("click", async () => {
  const textToCopy = textInput.value.trim();

  // TODO 7: Handle edge case — empty input
  if (!textToCopy) {
    showStatus("Please enter some text before copying.", "error");
    return;
  }

  // TODO 7: Handle edge case — Clipboard API unsupported (e.g. non-secure context or older browser)
  if (!navigator.clipboard || !navigator.clipboard.writeText) {
    showStatus("Clipboard API is not supported in this browser context.", "error");
    return;
  }

  try {
    // TODO 5: Use the Clipboard API to write text to the system clipboard
    await navigator.clipboard.writeText(textToCopy);

    // TODO 6: Update the UI dynamically on success
    showStatus("Copied to clipboard!", "success");
  } catch (err) {
    // TODO 7: Handle edge case — permission denied or clipboard write failure
    showStatus(`Failed to copy: ${err.message || "Permission denied."}`, "error");
  }
});
