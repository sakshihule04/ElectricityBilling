const API_BASE = '/api';

async function postData(url, data) {
    const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });
    return response.json();
}

// Registration function
async function register(userData) {
    try {
        const response = await postData(`${API_BASE}/users/register`, userData);
        if (response.id) {
            alert('Registration successful! Please login.');
            window.location.href = 'login.html';
        } else {
            alert('Registration failed.');
        }
    } catch (error) {
        console.error('Error registering:', error);
        alert('An error occurred during registration.');
    }
}

// Example: Login function
async function login(username, password) {
    const user = await postData(`${API_BASE}/users/login`, { username, password });
    if (user) {
        localStorage.setItem('user', JSON.stringify(user));
        window.location.href = 'dashboard.html';
    }
}