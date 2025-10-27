import React from 'react';
import { useNavigate } from 'react-router-dom';

function Home() {
    const navigate = useNavigate();

    const handleAdminLogin = () => {
        navigate('/login-admin?id=f');
    };

    const handleWasteCollectorLogin = () => {
        navigate('/login-user?id=f');
    };

    return (
        <div>
            <header style={{
                background: 'linear-gradient(135deg, #003087 0%, #005b9f 100%)',
                color: '#fff',
                padding: '20px 0',
                boxShadow: '0 2px 15px rgba(0, 0, 0, 0.1)'
            }}>
                <div className="container max-w-6xl mx-auto px-5">
                    <div className="flex justify-between items-center px-5">
                        <h1 className="text-2xl font-bold tracking-tight">
                        Smart<span style={{ color: '#85B5DC' }}>Waste</span> Management System
                        </h1>
                        <nav>
                            <ul className="flex">
                                <li><a href="/" className="text-white no-underline font-medium px-4 py-2 rounded-md bg-blue-600">Home</a></li>
                                
                            </ul>
                        </nav>
                    </div>
                </div>
            </header>

            <div className="container max-w-6xl mx-auto px-5">
                <main>
                    <section className="text-center p-20 rounded-xl mt-8 shadow-lg" style={{
                        background: 'linear-gradient(135deg, #005b9f 0%, #0077cc 100%)',
                        color: 'white'
                    }}>
                        <h2 className="text-4xl font-bold mb-4">SmartWaste Management System</h2>
                        <p className="text-xl max-w-2xl mx-auto opacity-90">
                            Efficient, eco-friendly waste management at your fingertips. Join us in creating a cleaner, bluer future.
                        </p>
                        <div className="mt-8 flex flex-col items-center space-y-4">
                            <h3 className="text-lg font-semibold">Select User Type</h3>
                            <button
                                onClick={handleAdminLogin}
                                className="bg-white text-blue-900 font-semibold px-6 py-3 rounded-md hover:shadow-lg hover:-translate-y-1 transition w-64"
                            >
                                Login as Admin
                            </button>
                            <button
                                onClick={handleWasteCollectorLogin}
                                className="bg-white text-blue-900 font-semibold px-6 py-3 rounded-md hover:shadow-lg hover:-translate-y-1 transition w-64"
                            >
                                Login as Waste Collector
                            </button>
                        </div>
                    </section>

                    <h2 className="text-center mt-16 mb-10 text-3xl text-blue-900">Our Features</h2>
                    <section className="flex justify-between flex-wrap gap-8 mb-16">
                        <div className="bg-white p-8 rounded-xl shadow-lg flex-1 min-w-[300px] border-t-4 border-blue-600 hover:-translate-y-2 transition">
                            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-5 text-blue-600 text-2xl">📡</div>
                            <h3 className="text-xl text-blue-900 mb-4">Admin Waste Tracking</h3>
                            <p className="text-gray-600">Monitor bin fullness levels effortlessly.</p>
                        </div>
                        <div className="bg-white p-8 rounded-xl shadow-lg flex-1 min-w-[300px] border-t-4 border-blue-600 hover:-translate-y-2 transition">
                            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-5 text-blue-600 text-2xl">📊</div>
                            <h3 className="text-xl text-blue-900 mb-4">Real-Time Updates</h3>
                            <p className="text-gray-600">Stay informed with live bin status monitoring.</p>
                        </div>
                        <div className="bg-white p-8 rounded-xl shadow-lg flex-1 min-w-[300px] border-t-4 border-blue-600 hover:-translate-y-2 transition">
                            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-5 text-blue-600 text-2xl">🚚</div>
                            <h3 className="text-xl text-blue-900 mb-4">Collector Notifications</h3>
                            <p className="text-gray-600">Waste collectors get alerts when bins are full.</p>
                        </div>
                    </section>
                </main>
            </div>

            <footer style={{
                background: 'linear-gradient(135deg, #003087 0%, #002b5c 100%)',
                color: 'white',
                padding: '40px 0 20px'
            }}>
                <div className="container max-w-6xl mx-auto px-5">
                    <div className="flex justify-between flex-wrap gap-8 mb-8">
                        <div className="flex-1 min-w-[200px]">
                            <h3 className="text-lg mb-5 relative">About Us</h3>
                            <ul className="list-none">
                                <li className="mb-2"><a href="/about" className="text-white opacity-80 hover:text-blue-400 no-underline">Our Mission</a></li>
                                <li className="mb-2"><a href="/team" className="text-white opacity-80 hover:text-blue-400 no-underline">Our Team</a></li>
                                <li className="mb-2"><a href="/partners" className="text-white opacity-80 hover:text-blue-400 no-underline">Partners</a></li>
                            </ul>
                        </div>
                        <div className="flex-1 min-w-[200px]">
                            <h3 className="text-lg mb-5 relative">Services</h3>
                            <ul className="list-none">
                                <li className="mb-2"><a href="/services/residential" className="text-white opacity-80 hover:text-blue-400 no-underline">Residential</a></li>
                                <li className="mb-2"><a href="/services/commercial" className="text-white opacity-80 hover:text-blue-400 no-underline">Commercial</a></li>
                                <li className="mb-2"><a href="/services/recycling" className="text-white opacity-80 hover:text-blue-400 no-underline">Recycling Programs</a></li>
                            </ul>
                        </div>
                        <div className="flex-1 min-w-[200px]">
                            <h3 className="text-lg mb-5 relative">Resources</h3>
                            <ul className="list-none">
                                <li className="mb-2"><a href="/blog" className="text-white opacity-80 hover:text-blue-400 no-underline">Blog</a></li>
                                <li className="mb-2"><a href="/faq" className="text-white opacity-80 hover:text-blue-400 no-underline">FAQ</a></li>
                                <li className="mb-2"><a href="/contact" className="text-white opacity-80 hover:text-blue-400 no-underline">Contact Us</a></li>
                            </ul>
                        </div>
                    </div>
                    <div className="text-center pt-5 border-t border-white border-opacity-10 text-sm text-white opacity-70">
                        <p>© 2025 SmartWaste Management System. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}

export default Home;