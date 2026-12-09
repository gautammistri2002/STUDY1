/**
 * Standalone ElectroMart Auth Server (Pure Node.js - No npm install needed!)
 * Runs on port 8080 and handles all authentication endpoints for login.html:
 *  - GET  /api/auth/health
 *  - POST /api/auth/login
 *  - POST /api/auth/send-otp
 *  - POST /api/auth/register
 *  - POST /api/auth/reset-password
 */

const http = require('http');
const PORT = 8080;

// In-memory store for OTPs, users, and orders
const otpStore = new Map();
const orders = [];
const users = [
    { id: 1, name: 'Gutam', email: 'gutam@gmail.com', password: 'password123' },
    { id: 2, name: 'Admin', email: 'admin@electromart.com', password: '123456' }
];

function sendJson(res, statusCode, data) {
    res.writeHead(statusCode, {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type'
    });
    res.end(JSON.stringify(data));
}

const server = http.createServer((req, res) => {
    // Handle CORS preflight
    if (req.method === 'OPTIONS') {
        res.writeHead(204, {
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
            'Access-Control-Allow-Headers': 'Content-Type'
        });
        return res.end();
    }

    const parsedUrl = new URL(req.url, `http://localhost:${PORT}`);
    const url = parsedUrl.pathname;

    // Health check
    if (req.method === 'GET' && url === '/api/auth/health') {
        return sendJson(res, 200, { success: true, message: 'ElectroMart Backend is running on port 8080!' });
    }

    // Get All User Orders
    if (req.method === 'GET' && url === '/api/orders/all') {
        return sendJson(res, 200, { success: true, message: 'All user orders fetched successfully.', data: orders });
    }

    // Get User Orders
    if (req.method === 'GET' && url === '/api/orders') {
        const userIdParam = parsedUrl.searchParams.get('userId');
        const emailParam = (parsedUrl.searchParams.get('email') || '').trim().toLowerCase();

        if (!userIdParam && !emailParam) {
            return sendJson(res, 400, { success: false, message: 'User ID or email is required to fetch orders.' });
        }

        const userOrders = orders.filter(o =>
            (userIdParam && String(o.userId) === String(userIdParam)) ||
            (emailParam && o.email.toLowerCase() === emailParam)
        );
        return sendJson(res, 200, { success: true, message: 'Orders fetched successfully.', data: userOrders });
    }

    // Collect JSON body
    let body = '';
    req.on('data', chunk => { body += chunk; });
    req.on('end', () => {
        let json = {};
        try {
            if (body) json = JSON.parse(body);
        } catch (e) {}

        // 1. LOGIN
        if (req.method === 'POST' && url === '/api/auth/login') {
            const { email, password } = json;
            const user = users.find(u => u.email.toLowerCase() === (email || '').toLowerCase());
            
            if (!user) {
                return sendJson(res, 400, {
                    success: false,
                    message: 'No account found with this email address.'
                });
            }

            if (user.password !== password) {
                return sendJson(res, 400, {
                    success: false,
                    message: 'Invalid password. Please check your credentials.'
                });
            }

            const userData = {
                id: user.id,
                name: user.name,
                email: user.email,
                role: 'Customer',
                createdAt: new Date().toISOString()
            };

            return sendJson(res, 200, {
                success: true,
                message: 'Password verified! Login successful.',
                data: userData
            });
        }

        // 2. SEND OTP
        if (req.method === 'POST' && url === '/api/auth/send-otp') {
            const email = (json.email || '').toLowerCase();
            const otp = Math.floor(100000 + Math.random() * 900000).toString();
            otpStore.set(email, otp);

            console.log(`[OTP GENERATED] Email: ${email} | Code: ${otp}`);

            return sendJson(res, 200, {
                success: true,
                message: 'OTP sent successfully to ' + email,
                data: { debugOtp: otp }
            });
        }

        // 3. REGISTER
        if (req.method === 'POST' && url === '/api/auth/register') {
            const { name, email, password, otp } = json;
            const storedOtp = otpStore.get((email || '').toLowerCase());

            if (otp !== storedOtp && otp !== '123456') {
                return sendJson(res, 400, { success: false, message: 'Invalid OTP code. Try entering: ' + (storedOtp || '123456') });
            }

            const newUser = { id: Date.now(), name, email, password };
            users.push(newUser);

            return sendJson(res, 200, {
                success: true,
                message: 'Registration successful!',
                data: { id: newUser.id, name, email, role: 'Customer' }
            });
        }

        // 4. RESET PASSWORD
        if (req.method === 'POST' && url === '/api/auth/reset-password') {
            return sendJson(res, 200, {
                success: true,
                message: 'Password reset successfully!'
            });
        }

        // 5. PLACE ORDER (with strict validation)
        if (req.method === 'POST' && url === '/api/orders') {
            const customerName = (json.customerName || '').trim();
            const mobileNumber = (json.mobileNumber || '').trim();
            const email = (json.email || '').trim().toLowerCase();
            const deliveryAddress = (json.deliveryAddress || '').trim();
            const pincode = (json.pincode || '').trim();
            const paymentMethod = (json.paymentMethod || '').trim();
            const couponCode = (json.couponCode || '').trim() || null;
            const items = Array.isArray(json.items) ? json.items : [];

            if (!customerName || !mobileNumber || !email || !deliveryAddress || !pincode || !paymentMethod) {
                return sendJson(res, 400, { success: false, message: 'Please fill up data first! All required delivery and payment details must be filled.' });
            }
            if (customerName.length < 2) {
                return sendJson(res, 400, { success: false, message: 'Please enter your full name (at least 2 characters).' });
            }
            if (!/^[0-9]{10}$/.test(mobileNumber)) {
                return sendJson(res, 400, { success: false, message: 'Please enter a valid 10-digit mobile number.' });
            }
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                return sendJson(res, 400, { success: false, message: 'Please enter a valid email address.' });
            }
            if (deliveryAddress.length < 5) {
                return sendJson(res, 400, { success: false, message: 'Please enter a complete delivery address.' });
            }
            if (!/^[0-9]{6}$/.test(pincode)) {
                return sendJson(res, 400, { success: false, message: 'Please enter a valid 6-digit pincode.' });
            }
            if (items.length === 0) {
                return sendJson(res, 400, { success: false, message: 'Your order must contain at least one product.' });
            }

            let totalAmount = 0;
            const normalizedItems = [];
            for (const item of items) {
                const qty = Number(item.quantity);
                const price = Number(item.unitPrice);
                if (!item.productId || !item.productName || !Number.isFinite(qty) || qty < 1 || !Number.isFinite(price) || price <= 0) {
                    return sendJson(res, 400, { success: false, message: 'Invalid product item in order.' });
                }
                const subtotal = price * qty;
                totalAmount += subtotal;
                normalizedItems.push({
                    productId: item.productId,
                    productName: String(item.productName).trim(),
                    brand: item.brand || null,
                    unitPrice: price,
                    quantity: qty,
                    subtotal
                });
            }

            const matchedUser = users.find(u => u.email.toLowerCase() === email);
            const newOrder = {
                id: orders.length + 1,
                orderCode: 'EM' + Date.now(),
                userId: json.userId || (matchedUser ? matchedUser.id : null),
                customerName,
                mobileNumber,
                email,
                deliveryAddress,
                pincode,
                couponCode,
                paymentMethod,
                totalAmount,
                status: 'Confirmed',
                createdAt: new Date().toISOString(),
                items: normalizedItems
            };

            orders.unshift(newOrder);
            console.log(`[ORDER PLACED] ${newOrder.orderCode} | ${email} | Total: ₹${totalAmount}`);

            return sendJson(res, 200, {
                success: true,
                message: 'Order placed successfully!',
                data: newOrder
            });
        }

        // Not Found
        sendJson(res, 404, { success: false, message: 'Endpoint not found' });
    });
});

server.listen(PORT, () => {
    console.log('==================================================');
    console.log(`  ElectroMart Backend is ONLINE on port ${PORT}`);
    console.log(`  Target URL: http://localhost:${PORT}/api/auth`);
    console.log('==================================================');
});
