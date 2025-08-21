

// Content script to handle filling the original URL in Microsoft 365 Chat
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.action === 'fillOriginalUrl') {
        const originalUrl = message.originalUrl;
        
        // Function to find and fill the edit field
        function findAndFillEditField() {
            // Look for element with title="Edit Field"
            const editField = document.querySelector('[title="Edit Field"]');
            
            if (editField) {
                // Try different methods to fill the field
                if (editField.tagName === 'INPUT' || editField.tagName === 'TEXTAREA') {
                    editField.value = `Please summarize this webpage: ${originalUrl}`;
                    editField.dispatchEvent(new Event('input', { bubbles: true }));
                    editField.dispatchEvent(new Event('change', { bubbles: true }));
                } else if (editField.contentEditable === 'true') {
                    editField.textContent = `Please summarize this webpage: ${originalUrl}`;
                    editField.dispatchEvent(new Event('input', { bubbles: true }));
                } else {
                    // Try to find input/textarea inside the element
                    const innerInput = editField.querySelector('input, textarea, [contenteditable="true"]');
                    if (innerInput) {
                        if (innerInput.tagName === 'INPUT' || innerInput.tagName === 'TEXTAREA') {
                            innerInput.value = `Please summarize this webpage: ${originalUrl}`;
                            innerInput.dispatchEvent(new Event('input', { bubbles: true }));
                            innerInput.dispatchEvent(new Event('change', { bubbles: true }));
                        } else if (innerInput.contentEditable === 'true') {
                            innerInput.textContent = `Please summarize this webpage: ${originalUrl}`;
                            innerInput.dispatchEvent(new Event('input', { bubbles: true }));
                        }
                    }
                }
                
                console.log('Successfully filled edit field with URL:', originalUrl);
                sendResponse({ success: true });
                return true;
            }
            
            return false;
        }
        
        // Try to find the field immediately
        if (findAndFillEditField()) {
            return true;
        }
        
        // If not found, wait for the page to load and try again
        let attempts = 0;
        const maxAttempts = 20;
        const interval = setInterval(() => {
            attempts++;
            
            if (findAndFillEditField() || attempts >= maxAttempts) {
                clearInterval(interval);
                if (attempts >= maxAttempts) {
                    console.log('Could not find edit field after maximum attempts');
                    sendResponse({ success: false, error: 'Edit field not found' });
                }
            }
        }, 1000);
        
        // Return true to indicate we will send a response asynchronously
        return true;
    }
});

// Also try to detect when we're on the Microsoft 365 Chat page and log available elements
if (window.location.hostname.includes('microsoft') && window.location.pathname.includes('chat')) {
    console.log('Microsoft 365 Chat page detected');
    
    // Log elements with title attributes for debugging
    setTimeout(() => {
        const elementsWithTitle = document.querySelectorAll('[title]');
        console.log('Elements with title attribute:', elementsWithTitle);
        elementsWithTitle.forEach(el => {
            console.log('Title:', el.getAttribute('title'), 'Element:', el);
        });
    }, 2000);
}


