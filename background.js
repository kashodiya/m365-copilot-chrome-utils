

// Background script for the Page Summarizer extension

// Listen for extension installation
chrome.runtime.onInstalled.addListener(() => {
    console.log('Page Summarizer extension installed');
});

// Handle messages from popup or content scripts
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.action === 'openChatTab') {
        // Open Microsoft 365 Chat in a new tab
        chrome.tabs.create({
            url: 'https://m365.cloud.microsoft/chat/?auth=2&origindomain=microsoft365'
        }).then((tab) => {
            sendResponse({ success: true, tabId: tab.id });
        }).catch((error) => {
            sendResponse({ success: false, error: error.message });
        });
        
        return true; // Will respond asynchronously
    }
});

// Optional: Handle tab updates to detect when Microsoft 365 Chat loads
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
    if (changeInfo.status === 'complete' && 
        tab.url && 
        tab.url.includes('m365.cloud.microsoft') && 
        tab.url.includes('chat')) {
        console.log('Microsoft 365 Chat tab loaded:', tabId);
    }
});


