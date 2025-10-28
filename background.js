chrome.runtime.onInstalled.addListener(() => {
  console.log("✅ Chrome AI Summarizer extension installed successfully!");
});

// Example: listen for messages from popup.js
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === "summarizeText") {
    console.log("🧠 Summarizing text:", message.data);

    // (In future) call AI API here and send back summary
    const summary = "This is a short summary of the given text.";
    sendResponse({ summary: summary });
  }
});
