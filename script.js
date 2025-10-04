const URL = "https://api.github.com/users/harshraj152003";

const nameValue = document.getElementById("name-value");
const bioValue = document.getElementById("bio-value");
const statusText = document.getElementById("status-text");


const updateOnlineStatus = () => {
    const isOnline = navigator.onLine;
    statusText.textContent = isOnline ? "Online" : "Offline";
    statusText.className = isOnline ? "online" : "offline";
};

window.addEventListener("online", updateOnlineStatus);
window.addEventListener("offline", updateOnlineStatus);


const getUserData = async () => {
    try {
        // Fetch the data
        const response = await fetch(URL);

        // Check for HTTP errors (e.g., 404 Not Found)
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const json = await response.json();

        // Update the card content
        nameValue.textContent = json.name || 'N/A'; // Use 'N/A' if name is null
        bioValue.textContent = json.bio || 'No bio provided.'; // Use default if bio is null

    } catch (error) {
        console.error("Error fetching user data:", error);
        nameValue.textContent = 'Error loading data.';
        bioValue.textContent = 'Could not connect to API.';
    }
};

/**
 * Main function to initialize the application.
 */
const init = () => {
    // 1. Check and set the initial online status
    updateOnlineStatus();

    // 2. Fetch the user data
    getUserData();
};

init();