
document.addEventListener('DOMContentLoaded', function() {
    const summarizeBtn = document.getElementById('summarizeBtn');
    const statusDiv = document.getElementById('status');
    
    summarizeBtn.addEventListener('click', async function() {
        try {
            // Disable button and show loading status
            summarizeBtn.disabled = true;
            statusDiv.textContent = 'Getting current page URL...';
            
            // Get the current active tab
            const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
            
            if (!tab || !tab.url) {
                throw new Error('Could not get current page URL');
            }
            
            const originalUrl = tab.url;
            statusDiv.textContent = 'Opening Microsoft 365 Chat...';
            
            // Create the Microsoft 365 Chat URL
            const chatUrl = 'https://m365.cloud.microsoft/chat/?auth=2&origindomain=microsoft365';
            
            // Open new tab with Microsoft 365 Chat
            const newTab = await chrome.tabs.create({ url: chatUrl });
            
            // Wait a moment for the page to load, then inject the URL
            setTimeout(() => {
                chrome.tabs.sendMessage(newTab.id, {
                    action: 'fillOriginalUrl',
                    originalUrl: originalUrl
                });
            }, 3000);
            
            statusDiv.textContent = 'Done! Check the new tab.';
            
            // Close popup after a short delay
            setTimeout(() => {
                window.close();
            }, 1500);
            
        } catch (error) {
            console.error('Error:', error);
            statusDiv.textContent = 'Error: ' + error.message;
            summarizeBtn.disabled = false;
        }
    });
});

