import React from 'react';
import { createBrowserRouter, RouterProvider, Link } from 'react-router';
import Layout from './Companant/Layout/Layout';
import Navbar from './Companant/Navbar/Navbar';
import Home from './Companant/Home/Home';
import Blog from './Companant/Blog/Blog';
import About from './Companant/About/About';
import PostDetails from './Companant/PostDetails/PostDetails';
import Privacy from './Companant/Privacy/Privacy';
import Terms from './Companant/Terms/Terms';

export default function App() {
  const router = createBrowserRouter([
    {
      path: '/',
      element: <Layout />,
      children: [
        { index: true, element: <Home /> },
        { path: 'blog', element: <Blog /> },
        { path: 'blog/:slug', element: <PostDetails /> },
        { path: 'about', element: <About /> },
        { path: 'privacy', element: <Privacy /> },
        { path: 'terms', element: <Terms /> },
      ],
    },
    {
      path: '*',
      element: (
        <>
          <Navbar />
          <div
            dir="rtl"
            className="min-h-[calc(100vh-80px)] bg-[#0a0a0a] text-white flex flex-col items-center justify-center text-center px-4"
          >
            <h1 className="text-7xl sm:text-8xl font-extrabold text-orange-500 mb-4">
              404
            </h1>
            <h2 className="text-2xl sm:text-3xl font-bold mb-3">
              عذراً، الصفحة غير موجودة
            </h2>
            <p className="text-gray-400 text-sm sm:text-base max-w-md mb-8">
              الرابط الذي تحاول الوصول إليه غير صحيح أو تم نقله.
            </p>
            <Link
              to="/"
              className="px-7 py-3 rounded-full bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm transition"
            >
              العودة للرئيسية
            </Link>
          </div>
        </>
      ),
    },
  ]);

  return <RouterProvider router={router} />;
}