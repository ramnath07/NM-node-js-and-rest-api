// server.js

const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000; // API runs on http://localhost:3000

// --- Mutable Mock Data (IMPORTANT: Changed from const to let) ---
let mockUsers = [ 
    { id: 1, name: 'Alice Smith', email: 'alice@app.com', role: 'Admin', status: 'Active' },
    { id: 2, name: 'Bob Johnson', email: 'bob@app.com', role: 'Editor', status: 'Inactive' },
    { id: 3, name: 'Charlie Brown', email: 'charlie@app.com', role: 'Viewer', status: 'Active' },
];
let nextUserId = mockUsers.length + 1;

const mockData = {
    totalUsers: 1542,
    activeSessions: 450,
    salesData: [ 
        { month: 'Jan', revenue: 15000 },
        { month: 'Feb', revenue: 21000 },
        { month: 'Mar', revenue: 18000 },
        { month: 'Apr', revenue: 25000 },
        { month: 'May', revenue: 32000 },
        { month: 'Jun', revenue: 29000 }
    ],
    trafficSources: [ 
        { source: 'Google', visits: 4500 },
        { source: 'Direct', visits: 2800 },
        { source: 'Social Media', visits: 1500 },
        { source: 'Referral', visits: 700 }
    ],
    userRolesDistribution: [ 
        { role: 'Admin', count: 5 },
        { role: 'Editor', count: 12 },
        { role: 'Viewer', count: 35 },
        { role: 'Support', count: 8 }
    ],
    productCategoriesSales: [ 
        { category: 'Electronics', sales: 45000 },
        { category: 'Apparel', sales: 28000 },
        { category: 'Home Goods', sales: 15000 },
        { category: 'Books', sales: 7000 }
    ],
    appSettings: { appName: 'Awesome Admin Dashboard', timezone: 'IST', defaultTheme: 'dark' }
};

// Middleware
app.use(cors()); 
app.use(express.json()); 

// --- API Endpoints ---

// 1. Login Endpoint (POST)
app.post('/api/login', (req, res) => {
    const { username, password } = req.body;
    if (username === 'admin' && password === '12345') {
        return res.json({ success: true, token: 'mock-auth-token-123', role: 'Admin' });
    } else {
        return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
});

// 2. Dashboard Summary Cards Endpoint (GET)
app.get('/api/summary', (req, res) => {
    res.json({
        users: mockData.totalUsers,
        sessions: mockData.activeSessions,
    });
});

// 3. Dashboard Sales Chart Endpoint (GET)
app.get('/api/sales-chart', (req, res) => {
    res.json(mockData.salesData);
});

// 4. GET All Users Endpoint 
app.get('/api/users', (req, res) => {
    res.json(mockUsers);
});

// 5. POST Add New User Endpoint (NEW)
app.post('/api/users', (req, res) => {
    const { name, email, role, status } = req.body;
    
    if (!name || !email) {
        return res.status(400).json({ success: false, message: 'Name and email are required.' });
    }

    const newUser = {
        id: nextUserId++, 
        name,
        email,
        role: role || 'Viewer', 
        status: status || 'Active', 
    };

    mockUsers.push(newUser);
    console.log(`User added: ${newUser.name}`);

    res.status(201).json({ success: true, user: newUser });
});

// 6. GET Single User Profile Endpoint (NEW)
app.get('/api/users/:id', (req, res) => {
    const userId = parseInt(req.params.id);
    const user = mockUsers.find(u => u.id === userId);

    if (user) {
        res.json(user);
    } else {
        res.status(404).json({ success: false, message: 'User not found.' });
    }
});

// 7. Reports: Traffic Sources Endpoint (GET)
app.get('/api/reports/traffic', (req, res) => {
    res.json(mockData.trafficSources);
});

// 8. Reports: User Roles Distribution Endpoint (GET)
app.get('/api/charts/user-roles', (req, res) => {
    res.json(mockData.userRolesDistribution);
});

// 9. Reports: Product Categories Sales Endpoint (GET)
app.get('/api/charts/product-categories-sales', (req, res) => {
    res.json(mockData.productCategoriesSales);
});

// 10. Settings Endpoint (GET)
app.get('/api/settings', (req, res) => {
    res.json(mockData.appSettings);
});

// --- Server Start ---
app.listen(port, () => {
    console.log(`✅ Admin Dashboard API running at http://localhost:${port}`);
});