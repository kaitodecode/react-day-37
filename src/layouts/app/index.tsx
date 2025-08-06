import { Outlet, useLocation } from "react-router";
import { FaHome, FaUserCircle, FaUsers, FaSignOutAlt } from 'react-icons/fa';
import { useNavigate, Link } from "react-router-dom";

export default function AppLayout() {
    const router = useNavigate();
    const location = useLocation();

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        router('/');
    };

    const isActiveRoute = (path: string) => {
        return location.pathname === path;
    };

    return (
        <div className="flex h-screen bg-black">
            {/* Sidebar */}
            <div className="w-64 bg-gray-900 shadow-lg">
                <div className="p-6 border-b border-gray-800">
                    <div className="flex items-center space-x-3">
                        <FaUserCircle className="text-3xl text-yellow-500" />
                        <div>
                            <h2 className="text-lg font-semibold text-white">Admin Panel</h2>
                            <p className="text-sm text-gray-400">Welcome back</p>
                        </div>
                    </div>
                </div>

                <nav className="mt-6">
                    <div className="px-4 space-y-2">
                        <Link to="/app/dashboard" className={`flex items-center space-x-3 p-3 rounded-lg transition-colors
                    duration-200 ${isActiveRoute('/app/dashboard') ? 'bg-yellow-900 text-yellow-500'
                                : 'text-gray-300 hover:bg-gray-800'}`}>
                            <FaHome className={`text-xl ${isActiveRoute('/app/dashboard') ? 'text-yellow-500' : ''}`} />
                            <span>Dashboard</span>
                        </Link>
                        <Link to="/app/students" className={`flex items-center space-x-3 p-3 rounded-lg transition-colors
                    duration-200 ${isActiveRoute('/app/students') ? 'bg-orange-900 text-orange-500'
                                : 'text-gray-300 hover:bg-gray-800'}`}>
                            <FaUserCircle className={`text-xl ${isActiveRoute('/app/students') ? 'text-orange-500' : ''}`} />
                            <span>Students</span>
                        </Link>
                        <Link to="/app/users" className={`flex items-center space-x-3 p-3 rounded-lg transition-colors
                    duration-200 ${isActiveRoute('/app/users') ? 'bg-yellow-900 text-yellow-500'
                                : 'text-gray-300 hover:bg-gray-800'}`}>
                            <FaUsers className={`text-xl ${isActiveRoute('/app/users') ? 'text-yellow-500' : ''}`} />
                            <span>Users</span>
                        </Link>
                    </div>

                    <div className="px-4 mt-8">
                        <button onClick={handleLogout}
                            className="flex items-center space-x-3 p-3 w-full rounded-lg transition-colors duration-200 
                                text-orange-500 hover:bg-gray-800">
                            <FaSignOutAlt className="text-xl" />
                            <span>Logout</span>
                        </button>
                    </div>
                </nav>
            </div>

            {/* Main Content */}
            <div className="flex-1 overflow-auto bg-gray-900">
                {/* Header */}
                <header className="bg-gray-800 shadow-sm sticky top-0 z-10">
                    <div className="px-6 py-4">
                        <h1 className="text-2xl font-semibold text-yellow-500">
                            {location.pathname.split('/').pop()?.replace(/^\w/, c => c.toUpperCase()) || 'Dashboard'}
                        </h1>
                    </div>
                </header>

                {/* Content Area */}
                <main className="p-6">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}
