import axios from "axios"
import { useEffect, useState } from "react"
import { FaEdit, FaTrash, FaPlus } from 'react-icons/fa'
import Swal from 'sweetalert2'

export default function UsersPage() {
    const [users, setUsers] = useState([])
    const [isEditModalOpen, setIsEditModalOpen] = useState(false)
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
    const [selectedUser, setSelectedUser] = useState<any>(null)
    const [page, setPage] = useState(1)
    const [search, setSearch] = useState('')
    const [totalPages, setTotalPages] = useState(0)

    const [editFormData, setEditFormData] = useState({
        name: '',
        email: '',
        phone: '',
        password: '',
        is_admin: 0
    })
    const [createFormData, setCreateFormData] = useState({
        name: '',
        email: '',
        phone: '',
        password: '',
        is_admin: 0
    })

    useEffect(() => {
        getUsers()
    }, [page, search])

    const getUsers = async () => {
        const token = localStorage.getItem('token')
        const res = await axios.get(`http://localhost:8000/api/users`, {
            params: {
                page,
                search
            },
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
        const { data, last_page } = res.data.data
        setUsers(data)
        setTotalPages(last_page)
    }

    const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearch(e.target.value)
        setPage(1)
    }

    const deleteUser = async (id: string) => {
        const result = await Swal.fire({
            title: 'Are you sure?',
            text: "You won't be able to revert this!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#3085d6',
            confirmButtonText: 'Yes, delete it!'
        })

        if (result.isConfirmed) {
            const token = localStorage.getItem('token')
            await axios.delete(`http://localhost:8000/api/users/${id}`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
            getUsers()
            Swal.fire(
                'Deleted!',
                'User has been deleted.',
                'success'
            )
        }
    }

    const handleEditClick = (user: any) => {
        setSelectedUser(user)
        setEditFormData({
            name: user.name,
            email: user.email,
            phone: user.phone,
            password: '',
            is_admin: user.is_admin
        })
        setIsEditModalOpen(true)
    }

    const handleEditFormChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.type === 'checkbox' ? (e.target.checked ? 1 : 0) : e.target.value
        setEditFormData({
            ...editFormData,
            [e.target.name]: value
        })
    }

    const handleCreateFormChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.type === 'checkbox' ? (e.target.checked ? 1 : 0) : e.target.value
        setCreateFormData({
            ...createFormData,
            [e.target.name]: value
        })
    }

    const updateUser = async (e: React.FormEvent) => {
        e.preventDefault()
        const token = localStorage.getItem('token')
        try {
            await axios.put(`http://localhost:8000/api/users/${selectedUser.id}`, editFormData, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
            setIsEditModalOpen(false)
            getUsers()
            Swal.fire(
                'Updated!',
                'User information has been updated.',
                'success'
            )
        } catch (error) {
            Swal.fire(
                'Error!',
                'Something went wrong.',
                'error'
            )
        }
    }

    const handleCreateSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        const token = localStorage.getItem('token')
        try {
            await axios.post('http://localhost:8000/api/users', createFormData, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
            setIsCreateModalOpen(false)
            setCreateFormData({
                name: '',
                email: '',
                phone: '',
                password: '',
                is_admin: 0
            })
            getUsers()
            Swal.fire(
                'Created!',
                'New user has been added.',
                'success'
            )
        } catch (error) {
            Swal.fire(
                'Error!',
                'Something went wrong.',
                'error'
            )
        }
    }

    return (
        <div className="bg-gray-900 rounded-lg shadow-lg p-6">
            <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-4">
                    <button 
                        className="flex items-center px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors duration-200"
                        onClick={() => setIsCreateModalOpen(true)}
                    >
                        <FaPlus className="mr-2" />
                        Add New User
                    </button>
                    <input
                        type="text"
                        placeholder="Search users..."
                        value={search}
                        onChange={handleSearch}
                        className="px-4 py-2 bg-gray-800 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                    />
                </div>
            </div>

            {users.length > 0 && (
                <>
                    <div className="overflow-x-auto">
                        <table className="min-w-full bg-gray-800 text-gray-200 rounded-lg overflow-hidden">
                            <thead>
                                <tr className="bg-gray-700">
                                    <th className="px-6 py-4 text-left text-sm font-semibold">Name</th>
                                    <th className="px-6 py-4 text-left text-sm font-semibold">Email</th>
                                    <th className="px-6 py-4 text-left text-sm font-semibold">Phone</th>
                                    <th className="px-6 py-4 text-left text-sm font-semibold">Role</th>
                                    <th className="px-6 py-4 text-left text-sm font-semibold">Created At</th>
                                    <th className="px-6 py-4 text-left text-sm font-semibold">Updated At</th>
                                    <th className="px-6 py-4 text-left text-sm font-semibold">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-700">
                                {users.map((user: any) => (
                                    <tr key={user.id} className="hover:bg-gray-700 transition-colors duration-200">
                                        <td className="px-6 py-4 text-sm">{user.name}</td>
                                        <td className="px-6 py-4 text-sm">{user.email}</td>
                                        <td className="px-6 py-4 text-sm">{user.phone}</td>
                                        <td className="px-6 py-4 text-sm">{user.is_admin ? 'Admin' : 'User'}</td>
                                        <td className="px-6 py-4 text-sm">
                                            {new Date(user.created_at).toLocaleDateString()}
                                        </td>
                                        <td className="px-6 py-4 text-sm">
                                            {new Date(user.updated_at).toLocaleDateString()}
                                        </td>
                                        <td className="px-6 py-4 text-sm">
                                            <button
                                                onClick={() => handleEditClick(user)}
                                                className="text-yellow-500 hover:text-yellow-600 mr-3 transition-colors duration-200"
                                            >
                                                <FaEdit className="text-lg" />
                                            </button>
                                            <button
                                                onClick={() => deleteUser(user.id)}
                                                className="text-orange-500 hover:text-orange-600 transition-colors duration-200"
                                            >
                                                <FaTrash className="text-lg" />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div className="mt-4 flex justify-center gap-2">
                        {[...Array(totalPages)].map((_, index) => (
                            <button
                                key={index}
                                onClick={() => setPage(index + 1)}
                                className={`px-3 py-1 rounded ${
                                    page === index + 1 
                                    ? 'bg-orange-500 text-white' 
                                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                                }`}
                            >
                                {index + 1}
                            </button>
                        ))}
                    </div>
                </>
            )}

            {/* Create Modal */}
            {isCreateModalOpen && (
                <div className="fixed inset-0 bg-black/40 bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-gray-800 p-8 rounded-xl w-[800px] shadow-2xl transform transition-all duration-300 scale-100">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-2xl text-white font-bold">Add New User</h2>
                            <button 
                                onClick={() => setIsCreateModalOpen(false)}
                                className="text-gray-400 hover:text-white transition-colors"
                            >
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>
                        <form onSubmit={handleCreateSubmit} className="space-y-6">
                            <div className="grid grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-gray-300 text-sm font-medium mb-2">Name</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={createFormData.name}
                                        onChange={handleCreateFormChange}
                                        className="w-full bg-gray-700 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-gray-300 text-sm font-medium mb-2">Email</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={createFormData.email}
                                        onChange={handleCreateFormChange}
                                        className="w-full bg-gray-700 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-gray-300 text-sm font-medium mb-2">Phone</label>
                                    <input
                                        type="text"
                                        name="phone"
                                        value={createFormData.phone}
                                        onChange={handleCreateFormChange}
                                        className="w-full bg-gray-700 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-gray-300 text-sm font-medium mb-2">Password</label>
                                    <input
                                        type="password"
                                        name="password"
                                        value={createFormData.password}
                                        onChange={handleCreateFormChange}
                                        className="w-full bg-gray-700 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500"
                                        required
                                    />
                                </div>
                                <div className="col-span-2">
                                    <label className="flex items-center space-x-3">
                                        <input
                                            type="checkbox"
                                            name="is_admin"
                                            checked={createFormData.is_admin === 1}
                                            onChange={handleCreateFormChange}
                                            className="form-checkbox h-5 w-5 text-orange-500"
                                        />
                                        <span className="text-gray-300 text-sm font-medium">Is Admin</span>
                                    </label>
                                </div>
                            </div>
                            <div className="flex justify-end gap-4 mt-8">
                                <button
                                    type="button"
                                    onClick={() => setIsCreateModalOpen(false)}
                                    className="px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors duration-200"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="px-6 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors duration-200"
                                >
                                    Create User
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Edit Modal */}
            {isEditModalOpen && (
                <div className="fixed inset-0 bg-black/40 bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-gray-800 p-8 rounded-xl w-[800px] shadow-2xl transform transition-all duration-300 scale-100">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-2xl text-white font-bold">Edit User</h2>
                            <button 
                                onClick={() => setIsEditModalOpen(false)}
                                className="text-gray-400 hover:text-white transition-colors"
                            >
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>
                        <form onSubmit={updateUser} className="space-y-6">
                            <div className="grid grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-gray-300 text-sm font-medium mb-2">Name</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={editFormData.name}
                                        onChange={handleEditFormChange}
                                        className="w-full bg-gray-700 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-gray-300 text-sm font-medium mb-2">Email</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={editFormData.email}
                                        onChange={handleEditFormChange}
                                        className="w-full bg-gray-700 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-gray-300 text-sm font-medium mb-2">Phone</label>
                                    <input
                                        type="text"
                                        name="phone"
                                        value={editFormData.phone}
                                        onChange={handleEditFormChange}
                                        className="w-full bg-gray-700 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-gray-300 text-sm font-medium mb-2">Password</label>
                                    <input
                                        type="password"
                                        name="password"
                                        value={editFormData.password}
                                        onChange={handleEditFormChange}
                                        className="w-full bg-gray-700 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500"
                                        placeholder="Leave blank to keep current password"
                                    />
                                </div>
                                <div className="col-span-2">
                                    <label className="flex items-center space-x-3">
                                        <input
                                            type="checkbox"
                                            name="is_admin"
                                            checked={editFormData.is_admin === 1}
                                            onChange={handleEditFormChange}
                                            className="form-checkbox h-5 w-5 text-orange-500"
                                        />
                                        <span className="text-gray-300 text-sm font-medium">Is Admin</span>
                                    </label>
                                </div>
                            </div>
                            <div className="flex justify-end gap-4 mt-8">
                                <button
                                    type="button"
                                    onClick={() => setIsEditModalOpen(false)}
                                    className="px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors duration-200"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="px-6 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors duration-200"
                                >
                                    Update User
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    )
}