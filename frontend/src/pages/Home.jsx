import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Home({ user }) {
  const navigate = useNavigate();

  useEffect(() => {
    // if user is not logged in, redirect to login
    if (!localStorage.getItem('token')) {
      navigate('/login');
    }
  }, [navigate]);

  return (
    <div>
      <section className="mb-8">
        <div className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-lg p-8">
          <h1 className="text-3xl font-bold">Welcome to Shoply</h1>
          <p className="mt-2">A neat shop starter — featured products, banners and more.</p>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-4">Featured Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {[1,2,3,4,5,6].map((i)=> (
            <div key={i} className="bg-white rounded shadow p-4">
              <div className="h-40 bg-gray-100 rounded mb-4 flex items-center justify-center">Image</div>
              <h3 className="font-semibold">Product {i}</h3>
              <p className="text-sm text-gray-500">Short product description</p>
              <div className="mt-3 font-bold">₹{(i*499).toFixed(0)}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
