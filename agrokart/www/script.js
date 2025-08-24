// script.jsconst products = [
    // Sample product data
const product = [
    {
        image: "https://img.freepik.com/free-photo/bowl-ripe-potato-marble-table_114579-74893.jpg?size=626&ext=jpg&ga=GA1.1.1826414947.1723334400&semt=ais_hybrid",
        price: 30,
        quantityGrams: 1000000,
        quantityKgs: 100,
        buyers: 13,
        totalQuantitySold: 26,
    },
    {
        image: "https://www.world-grain.com/ext/resources/2022/10/25/Rice_AdobeStock_64819529_E.jpg?height=667&t=1666706505&width=1080",
        price: 40,
        quantityGrams: 50000,
        quantityKgs:50,
        buyers: 10,
        totalQuantitySold: 15,
    },
];


const sellingHistor = [
    {
        image: "https://img.freepik.com/free-photo/bowl-ripe-potato-marble-table_114579-74893.jpg?size=626&ext=jpg&ga=GA1.1.1826414947.1723334400&semt=ais_hybrid",
        price: 30,
        quantitySold: 26,
        buyers: 13,
    },
    {
        image: "https://www.world-grain.com/ext/resources/2022/10/25/Rice_AdobeStock_64819529_E.jpg?height=667&t=1666706505&width=1080",
        price: 40,
        quantitySold: 15,
        buyers: 10,
    },
];



// script.js

// Translations object
const translations = {
    en: {
        headerTitle: "AGROkart",
        loginTitle: "Login",
        usernamePlaceholder: "Email/Username",
        passwordPlaceholder: "Password",
        loginButton: "Login",
        registerText: "Don't have an account?<a href='register.html'> Register here",
        forgotPasswordText: "Forgot your password?<a href='forgot-password.html'> Click here"
    },
    hi: {
        headerTitle: "एजीआरोकार्ट",
        loginTitle: "लॉगिन",
        usernamePlaceholder: "ईमेल/उपयोगकर्ता नाम",
        passwordPlaceholder: "पासवर्ड",
        loginButton: "लॉगिन",
        registerText: "क्या आपके पास खाता नहीं है? <a href='register.html'>यहाँ पंजीकरण करें</a>",
        forgotPasswordText: "क्या आपका पासवर्ड भूल गए? <a href='forgot-password.html'>यहाँ क्लिक करें</a>"
    },
    mr: {
        headerTitle: "एजीआरोकार्ट",
        loginTitle: "लॉगिन",
        usernamePlaceholder: "ईमेल/वापरकर्ता नाव",
        passwordPlaceholder: "गुप्तशब्द",
        loginButton: "लॉगिन",
        registerText: "तुमच्याकडे खाते नाही का? <a href='register.html'>येथे नोंदणी करा</a>",
        forgotPasswordText: "तुमचा पासवर्ड विसरलात का? <a href='forgot-password.html'>येथे क्लिक करा</a>"
    },
    kn: {
        headerTitle: "ಎಜಿಆರ್‌ಒಕೆಆರ್‌ಟಿ",
        loginTitle: "ಲಾಗಿನ್",
        usernamePlaceholder: "ಇಮೇಲ್/ಬಳಕೆದಾರ ಹೆಸರು",
        passwordPlaceholder: "ಪಾಸ್ವರ್ಡ್",
        loginButton: "ಲಾಗಿನ್",
        registerText: "ನಿಮ್ಮ ಬಳಿ ಖಾತೆ ಇಲ್ಲವೇ? <a href='register.html'>ಇಲ್ಲಿ ನೋಂದಾಯಿಸಿ</a>",
        forgotPasswordText: "ನಿಮ್ಮ ಪಾಸ್ವರ್ಡ್ ಮರೆತಿದ್ದೀರಾ? <a href='forgot-password.html'>ಇಲ್ಲಿ ಕ್ಲಿಕ್ ಮಾಡಿ</a>"
    }
};

// Function to update text based on selected language
function updateLanguage(lang) {
    document.getElementById("header-title").innerText = translations[lang].headerTitle;
    document.getElementById("login-title").innerText = translations[lang].loginTitle;
    document.getElementById("login-username").placeholder = translations[lang].usernamePlaceholder;
    document.getElementById("login-password").placeholder = translations[lang].passwordPlaceholder;
    document.getElementById("login-button").innerText = translations[lang].loginButton;

    // Update register and forgot password text with HTML links
    document.getElementById("register-text").innerHTML = translations[lang].registerText;
    document.getElementById("forgot-password-text").innerHTML = translations[lang].forgotPasswordText;
}

// Event listener for language selection
document.getElementById("language-select").addEventListener("change", function() {
    updateLanguage(this.value);
});

// Set default language to English on page load
window.onload = function() {
    updateLanguage('en');
};
// Select the forms and message elements
const loginForm = document.getElementById('login-form');
const registrationForm = document.getElementById('registration-form');
const loginErrorMessage = document.getElementById('login-error-message');
const registerErrorMessage = document.getElementById('register-error-message');
const loginSuccessMessage = document.getElementById('login-success-message');
const registerSuccessMessage = document.getElementById('register-success-message');

// Function to show messages
function showMessage(element, message, isSuccess) {
    element.textContent = message; // Set the message text
    element.style.display = 'block'; // Show the message
    element.style.color = isSuccess ? '#4CAF50' : '#FF0000'; // Green for success, red for error
    // Optional: Hide the message after a few seconds
    setTimeout(function() {
        element.style.display = 'none'; // Hide the message
    }, 3000); // 3000 milliseconds = 3 seconds
}

// Event listener for the login form submission
loginForm.addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent the default form submission
    const username = document.getElementById('login-username').value;
    const password = document.getElementById('login-password').value;

    // Basic validation
    if (username === "" || password === "") {
        showMessage(loginErrorMessage, 'Please fill in all fields.', false);
    } else if (!validateEmail(username)) {
        showMessage(loginErrorMessage, 'Please enter a valid email address.', false);
    } else {
        showMessage(loginSuccessMessage, 'Login form submitted!', true);
        loginErrorMessage.style.display = 'none'; // Hide error message if any
        // Redirect to dashboard after successful login
        window.location.href = 'dashboard.html'; // Redirect to dashboard
    }
});

// Event listener for the registration form submission
registrationForm.addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent the default form submission
    const firstName = document.getElementById('first-name').value;
    const lastName = document.getElementById('last-name').value;
    const email = document.getElementById('register-email').value;
    const username = document.getElementById('register-username').value;
    const password = document.getElementById('register-password').value;
    const confirmPassword = document.getElementById('confirm-password').value;

    // Basic validation
    if (firstName === "" || lastName === "" || email === "" || username === "" || password === "" || confirmPassword === "") {
        showMessage(registerErrorMessage, 'Please fill in all fields.', false);
    } else if (!validateEmail(email)) {
        showMessage(registerErrorMessage, 'Please enter a valid email address.', false);
    } else if (password.length < 6) {
        showMessage(registerErrorMessage, 'Password must be at least 6 characters long.', false);
    } else if (password !== confirmPassword) {
        showMessage(registerErrorMessage, 'Passwords do not match.', false);
    } else {
        showMessage(registerSuccessMessage, 'Registration form submitted!', true);
        registerErrorMessage.style.display = 'none'; // Hide error message if any
        // Redirect to dashboard after successful registration
        window.location.href = 'dashboard.html'; // Redirect to dashboard
    }
});

// Function to validate email format
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // Simple regex for email validation
    return re.test(String(email).toLowerCase());
}

// Function to open the account modal
function openAccount() {
    document.getElementById("account-modal").style.display = "block";
}

// Function to close the account modal
function closeAccount() {
    document.getElementById("account-modal").style.display = "none";
}

// Function to set user details dynamically
function setUserDetails(username, email, accountType) {
    document.getElementById("username").innerText = username;
    document.getElementById("username-details").innerText = username;
    document.getElementById("email-details").innerText = email;
    document.getElementById("account-type-details").innerText = accountType;
}

// Example user data for demonstration
const users = [
    { username: "Anubhav Raj", email: "rajanubhav668@gmail.com", accountType: "Buyer" },
    { username: "Anchita Marodia", email: "anchitamarodia07@gmail.com", accountType: "Seller" },
    { username: "Afaque Imam Khan", email: "afaqueimamkhan@gmail.com", accountType: "Buyer" },
    { username: "Kishan Kumar", email: "kishan5566@gmail.com", accountType: "Buyer" },
    { username: "Pushpa Devangan", email: "pushpadev798@gmail.com", accountType: "Buyer" },
    { username: "Maina Bhusan", email: "Maina1234@gmail.com", accountType: "Seller" },
    { username: "Kishore Kishan", email: "kishorekishan55@gmail.com", accountType: "Seller" },
    { username: "Kiran Raj", email: "kiran668@gmail.com", accountType: "Buyer" },
    { username: "Siya Raj", email: "siya668@gmail.com", accountType: "Buyer" }
];

// Function to set background image based on account type
function setBackgroundImage(accountType) {
    const backgroundImage = document.querySelector('.background-image');

    if (accountType === 'Seller') {
        backgroundImage.style.backgroundImage = 'url(https://img.freepik.com/free-photo/closeup-shot-rice-plant-sunset-with-plantation-background_181624-42264.jpg?t=st=1725705722~exp=1725709322~hmac=bb7af1c56f79d95293ead1ac1686c29288edad769417120013ddbb3fe5676bfd&w=1060)';
    } else {
        backgroundImage.style.backgroundImage = 'url(https://www.adgully.com/img/800/202004/agri-ecommerce_2.jpg)';
    }
}

// Call this function when the dashboard loads
window.onload = function() {
    // Simulate fetching the user data from local storage or a database
    const currentUser = users[0]; // For demonstration, using the first user
    if (currentUser) {
        setUserDetails(currentUser.username, currentUser.email, currentUser.accountType);
    } else {
        console.error('User not found');
    }
};
// Array to hold product details
const products = [];
const sellingHistory = [];

// Function to open the Selling Products modal
function openSellingProducts() {
    document.getElementById("selling-products-modal").style.display = "block";
}

// Function to close the Selling Products modal
function closeSellingProducts() {
    document.getElementById("selling-products-modal").style.display = "none";
}

// Function to open the Managing Products modal


function openManagingProducts() {
    document.getElementById("managing-products-modal").style.display = "block";
    displayProducts(); // Display products when the modal opens
}

// Function to close the Managing Products modal
function closeManagingProducts() {
    document.getElementById("managing-products-modal").style.display = "none";
}



// Event listener for the crop upload form submission
// script.js

document.getElementById("crop-upload-form").addEventListener("submit", async function(event) {
    event.preventDefault();
    
    const cropName = document.getElementById("crop-name").value;
    const cropImage = document.getElementById("crop-image").files[0];
    const cropPrice = document.getElementById("crop-price").value;
    const cropQuantityGrams = document.getElementById("crop-quantity-grams").value;
    const cropQuantityKgs = document.getElementById("crop-quantity-kgs").value;

    const formData = new FormData();
    formData.append("name", cropName);
    formData.append("image", cropImage);
    formData.append("price", cropPrice);
    formData.append("quantityGrams", cropQuantityGrams);
    formData.append("quantityKgs", cropQuantityKgs);

    try {
        const response = await fetch('/upload', { // Adjust the endpoint as needed
            method: 'POST',
            body: formData
        });

        if (!response.ok) throw new Error(await response.text());
        
        document.getElementById("success-message").innerText = 'Crop uploaded successfully!';
        
        // Clear form fields
        document.getElementById("crop-name").value = '';
        document.getElementById("crop-image").value = '';
        document.getElementById("crop-price").value = '';
        document.getElementById("crop-quantity-grams").value = '';
        document.getElementById("crop-quantity-kgs").value = '';
        
    } catch (error) {
        document.getElementById("success-message").innerText = 'Error uploading crop: ' + error.message;
    }

    // Close the modal after submission
    closeSellingProducts();

    // Display updated products in the Managing Products modal
    displayProducts();
});

// Function to display products in the Managing Products modal

// Function to open the managing products modal
function openManagingProducts() {
    const modal = document.getElementById("managing-products-modal");
    modal.style.display = "block";

    const tableBody = document.getElementById("products-table-body");
    tableBody.innerHTML = ""; // Clear existing rows

    // Populate the table with product data
    product.forEach((item, index) => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td><img src="${item.image}" alt="Product Image"></td>
            <td>${item.price}</td>
            <td>${item.quantityGrams}</td>
            <td>${item.quantityKgs}</td>
            <td>${item.buyers}</td>
            <td>${item.totalQuantitySold}</td>
           
        `;
        tableBody.appendChild(row);
    });

    // Show a message if no products are available
    if (product.length === 0) {
        tableBody.innerHTML = `<tr><td colspan="7">No products available.</td></tr>`;
    }
}





// Function to add to selling history
function addToSellingHistory(product, quantitySold) {
    const historyEntry = {
        image: product.image,
        price: product.price,
        quantitySold: quantitySold,
        buyers: product.buyers
    };
    sellingHistory.push(historyEntry);
}




// Function to open the Selling History modal
function openSellingHistory() {
    document.getElementById("selling-history-modal").style.display = "flex";
    displaySellingHistory(); // Display selling history when the modal opens
}

// Function to close the Selling History modal
function closeSellingHistory() {
    document.getElementById("selling-history-modal").style.display = "none";
}



// Function to display selling history in the table
function displaySellingHistory() {
    console.log("Displaying selling history...");
    // console.log("Selling History Array:", sellingHistor);

    const sellingHistoryTableBody = document.querySelector("#selling-history-table tbody");
    if (!sellingHistoryTableBody) {
        console.error("Table body not found!");
        return;
    }

    sellingHistoryTableBody.innerHTML = ""; // Clear existing rows

    if (sellingHistor.length === 0) {
        console.log("No history available to display.");
        sellingHistoryTableBody.innerHTML = `<tr><td colspan="4">No selling history available.</td></tr>`;
        return;
    }

    sellingHistor.forEach((historyItem) => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td><img src="${historyItem.image}" alt="Sold Product"></td>
            <td>${historyItem.price}</td>
            <td>${historyItem.quantitySold}</td>
            <td>${historyItem.buyers}</td>
        `;

        sellingHistoryTableBody.appendChild(row);
    });
}





// Function to show success message
function showSuccessMessage(message) {
    const successMessage = document.getElementById('success-message');
    successMessage.textContent = message;
    successMessage.style.display = 'block';

    // Hide the message after a few seconds
    setTimeout(function() {
        successMessage.style.display = 'none';
    }, 3000);
}




// =----------------------------------------------------------------------------
