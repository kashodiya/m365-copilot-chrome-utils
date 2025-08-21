
# Page Summarizer Chrome Extension

A Chrome extension that allows users to quickly summarize web pages using Microsoft 365 Chat.

## Features

- Click the extension icon to open a popup
- Click "Summarize this page" button to automatically:
  - Get the current page URL
  - Open Microsoft 365 Chat in a new tab
  - Fill in the chat field with a request to summarize the current page

## Installation

1. Open Chrome and navigate to `chrome://extensions/`
2. Enable "Developer mode" in the top right corner
3. Click "Load unpacked" button
4. Select the folder containing this extension's files
5. The extension should now appear in your extensions list

## Usage

1. Navigate to any webpage you want to summarize
2. Click the Page Summarizer extension icon in the Chrome toolbar
3. Click the "Summarize this page" button in the popup
4. A new tab will open with Microsoft 365 Chat
5. The extension will automatically fill in a request to summarize your original page

## Files Structure

- `manifest.json` - Extension configuration and permissions
- `popup.html` - The popup interface HTML
- `popup.js` - Popup functionality and button handling
- `content.js` - Content script for interacting with web pages
- `background.js` - Background service worker for tab management

## Permissions

- `activeTab` - To get the current page URL
- `tabs` - To create new tabs and send messages

## Notes

- The extension targets the Microsoft 365 Chat interface
- It looks for an HTML element with `title="Edit Field"` to fill in the summarization request
- If the target field is not found immediately, the extension will retry for up to 20 seconds

## Troubleshooting

If the extension doesn't work as expected:

1. Check the browser console for error messages
2. Ensure you're logged into Microsoft 365
3. Verify the Microsoft 365 Chat URL is accessible
4. Try reloading the extension in `chrome://extensions/`

