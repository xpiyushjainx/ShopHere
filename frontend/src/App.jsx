import React, { useEffect, useState } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import axios from 'axios';


function App() {
const [user, setUser] = useState(null);
const navigate = useNavigate();


useEffect(() => {
const token = localStorage.getItem('token');
if (token) {
axios
.get(`${import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000'}/api/auth/me`, {
headers: { Authorization: `Bearer ${token}` }
})
.then((res) => setUser(res.data))
.catch(() => {
localStorage.removeItem('token');
setUser(null);
});
} else {
// not logged in
}
}, []);


return (
<div className="min-h-screen flex flex-col">
<Navbar user={user} setUser={setUser} />


<main className="flex-1 container mx-auto px-4 py-8">
<Routes>
<Route path="/" element={<Home user={user} />} />
<Route
path="/login"
element={<Login setUser={setUser} />} />
<Route
path="/signup"
element={<Signup setUser={setUser} />} />
</Routes>
</main>


<Footer />
</div>
);
}


export default App;