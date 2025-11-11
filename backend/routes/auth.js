const express = require('express');


user = new User({ name, email, password: hashedPassword });
await user.save();


const payload = { user: { id: user.id } };
jwt.sign(
payload,
process.env.JWT_SECRET,
{ expiresIn: process.env.TOKEN_EXPIRES_IN || '7d' },
(err, token) => {
if (err) throw err;
res.json({ token, user: { id: user.id, name: user.name, email: user.email } });
}
);
} catch (err) {
console.error(err.message);
res.status(500).send('Server error');
}
});


// POST /api/auth/login
router.post('/login', async (req, res) => {
const { email, password } = req.body;
try {
const user = await User.findOne({ email });
if (!user) return res.status(400).json({ message: 'Invalid credentials' });


const isMatch = await bcrypt.compare(password, user.password);
if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });


const payload = { user: { id: user.id } };
jwt.sign(
payload,
process.env.JWT_SECRET,
{ expiresIn: process.env.TOKEN_EXPIRES_IN || '7d' },
(err, token) => {
if (err) throw err;
res.json({ token, user: { id: user.id, name: user.name, email: user.email } });
}
);
} catch (err) {
console.error(err.message);
res.status(500).send('Server error');
}
});


// GET /api/auth/me (protected)
router.get('/me', authMiddleware, async (req, res) => {
try {
const user = await User.findById(req.user.id).select('-password');
res.json(user);
} catch (err) {
console.error(err.message);
res.status(500).send('Server error');
}
});


module.exports = router;