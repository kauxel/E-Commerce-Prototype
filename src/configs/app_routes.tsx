import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom'
import { useEffect, useState } from 'react'

import Login from '../pages/auth/login'
import Register from '../pages/auth/register'
import ResetPassword from '../pages/auth/reset_password'
import Dashboard from '../pages/dashboard/dashboard'
import OrderProduct from '../pages/order/order_product'

import { GetLocStorage } from '../utils/useStorage'
import { validateToken } from '../services/api_services/requests/auth_request'
import MainLayout from '../layouts/MainLayout'

const PrivateRoute = () => {
    const [isAuth, setIsAuth] = useState<boolean | null>(null)

    useEffect(() => {
        const checkAuth = async () => {
            const token = GetLocStorage("Token")

            if (!token) {
                setIsAuth(false)
                return
            }

            try {
                const res = await validateToken(token)
                setIsAuth(res?.valid)
            } catch {
                setIsAuth(false)
            }
        }

        checkAuth()
    }, [])

    if (isAuth === null) return <div>Loading...</div>

    return isAuth ? <Outlet /> : <Navigate to="/login" replace />
}

const AppRoutes = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<MainLayout />}>
                    <Route path='/' element={<Dashboard />} />
                    <Route path='/login' element={<Login />} />
                    <Route path='/register' element={<Register />} />
                    <Route path='/reset-password' element={<ResetPassword />} />

                    <Route element={<PrivateRoute />}>
                        <Route path='/order' element={<OrderProduct />} />
                    </Route>
                </Route>
            </Routes>
        </BrowserRouter>
    )
}

export default AppRoutes