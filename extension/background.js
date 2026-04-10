let activeTab = null;
let startTime = null;

chrome.tabs.onActivated.addListener(async (info) => {
    const tab = await chrome.tabs.get(info.tabId);

    if (activeTab && startTime) {
        let timeSpent = Date.now() - startTime;

        fetch("http://localhost:5000/api/activity/save", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                site: activeTab,
                time: timeSpent
            })
        });
    }

    activeTab = new URL(tab.url).hostname;
    startTime = Date.now();
});