import React from 'react';
import { Link, useNavigate } from 'react-router-dom';


export default function Navbar({ user, setUser }) {
const navigate = useNavigate();


const logout = () => {
localStorage.removeItem('token');
setUser(null);
navigate('/login');
};


return (
<nav className="bg-white shadow">
<div className="container mx-auto px-4 py-4 flex items-center justify-between">
<Link to="/" className="text-2xl font-semibold">Shoply</Link>
<div className="flex items-center gap-4">
<Link to="/" className="hidden md:inline">Home</Link>
{user ? (
<>
<span className="hidden md:inline">Hi, {user.name}</span>
<button onClick={logout} className="btn">Logout</button>
</>
) : (
<>
<Link to="/login" className="btn">Login</Link>
<Link to="/signup" className="btn-outline">Sign up</Link>
</>
)}