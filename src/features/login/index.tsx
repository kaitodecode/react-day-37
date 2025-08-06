import axios from "axios"
import { useState } from "react"
import { FaEnvelope, FaLock, FaUserCircle } from 'react-icons/fa'
import { useNavigate } from "react-router"

export default function LoginPage() {
    const router = useNavigate()
    const [formData, setFormData] = useState({
        email: '',
        password: '',
    })

    const handleSubmit = async() => {
        const response = await axios.post('http://localhost:8000/api/login', formData)
        const data = response.data
        console.log(data)
        if (data.status == "success") {
            localStorage.setItem('token', data.data.token)
            localStorage.setItem('user', JSON.stringify(data.data.user))
            router('/app/dashboard')
        } else {
            alert(data.message)
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-900">
            <div className="bg-gray-800 p-8 rounded-lg shadow-2xl w-full max-w-md border border-gray-700">
                <div className="text-center mb-8">
                    <FaUserCircle className="mx-auto text-6xl text-yellow-500 mb-4" />
                    <h1 className="text-3xl font-bold text-white">Welcome Back</h1>
                    <p className="text-gray-400 mt-2">Please sign in to continue</p>
                </div>
                
                <form className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                            Email Address
                        </label>
                        <div className="relative">
                            <FaEnvelope className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
                            <input
                                type="email"
                                className="w-full pl-10 pr-4 py-3 rounded-lg bg-gray-700 border border-gray-600 text-white placeholder-gray-400 focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition duration-200"
                                placeholder="Enter your email"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            />
                        </div>
                    </div>
                    
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                            Password
                        </label>
                        <div className="relative">
                            <FaLock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
                            <input
                                type="password"
                                className="w-full pl-10 pr-4 py-3 rounded-lg bg-gray-700 border border-gray-600 text-white placeholder-gray-400 focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition duration-200"
                                placeholder="Enter your password"
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            />
                        </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                        <div className="flex items-center">
                            <input
                                type="checkbox"
                                className="h-4 w-4 bg-gray-700 border-gray-600 rounded text-yellow-500 focus:ring-yellow-500"
                            />
                            <label className="ml-2 block text-sm text-gray-300">
                                Remember me
                            </label>
                        </div>
                        <a href="#" className="text-sm text-yellow-500 hover:text-yellow-400">
                            Forgot password?
                        </a>
                    </div>
                    
                    <button
                        className="w-full bg-yellow-500 text-gray-900 py-3 px-4 rounded-lg hover:bg-yellow-400 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:ring-offset-2 focus:ring-offset-gray-800 transition duration-200 font-medium"
                        onClick={handleSubmit}
                        type="button"
                    >
                        Sign In
                    </button>
                </form>
                
                <div className="mt-6 text-center">
                    <p className="text-sm text-gray-400">
                        Don't have an account?{' '}
                        <a href="#" className="text-yellow-500 hover:text-yellow-400 font-medium">
                            Sign up
                        </a>
                    </p>
                </div>
            </div>
        </div>
    )
}