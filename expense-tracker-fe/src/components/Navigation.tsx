'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useEffect } from 'react'
import {
    LayoutDashboard,
    Receipt,
    LogOut,
    Settings,
    ArrowRightToLine,
    ArrowLeftToLine,
    Wallet,
    Tags,
    Menu,
    X,
} from 'lucide-react'
import { ThemeToggle } from './ThemeToggle'
import { useAuth } from '@/hooks/useAuth'
import Image from 'next/image'

const navItems = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Expenses', href: '/expenses', icon: Receipt },
    { name: 'Budget', href: '/budget', icon: Wallet },
    { name: 'Categories', href: '/categories', icon: Tags },
]

interface NavigationProps {
    collapsed: boolean
    setCollapsed: (collapsed: boolean) => void
}

export default function Navigation({ collapsed, setCollapsed }: NavigationProps) {
    const pathname = usePathname()
    const { user, logout, isLoading } = useAuth()
    const [mounted, setMounted] = useState(false)
    const [mobileOpen, setMobileOpen] = useState(false)

    useEffect(() => {
        setMounted(true)
    }, [])

    // Close mobile drawer on route change
    useEffect(() => {
        setMobileOpen(false)
    }, [pathname])

    const handleLogout = async () => {
        try {
            await logout()
        } catch (error) {
            console.error('Logout error:', error)
        } finally {
            window.location.href = '/auth/login'
        }
    }

    const isAuthPage = pathname?.startsWith('/auth')

    if (!mounted || isAuthPage) {
        return null
    }

    const isAdmin = Boolean(user?.is_staff && user?.is_superuser)

    return (
        <>
            {/* Mobile Top Bar (gives content full width & avoids cramped rail) */}
            <header className="md:hidden fixed top-0 inset-x-0 z-30 h-14 bg-lavender-smoke dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 flex items-center justify-between">
                <Link href="/dashboard" className="flex items-center gap-2.5 min-w-0">
                    <Image
                        src="/images/logo.jpeg"
                        alt="Logo"
                        width={64}
                        height={64}
                        className="size-8 rounded-full shrink-0"
                    />
                    <span className="text-sm font-semibold text-white dark:text-slate-100 truncate">
                        Expense Manager
                    </span>
                </Link>

                <div className="flex items-center gap-1">
                    <ThemeToggle />
                    <button
                        type="button"
                        onClick={() => setMobileOpen((prev) => !prev)}
                        aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                        aria-expanded={mobileOpen}
                        className="p-2 rounded-lg text-white dark:text-slate-300 hover:bg-storm-blue dark:hover:bg-slate-800 transition-colors"
                    >
                        {mobileOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>
            </header>

            {/* Mobile Backdrop */}
            {mobileOpen && (
                <button
                    type="button"
                    aria-label="Close navigation menu"
                    onClick={() => setMobileOpen(false)}
                    className="md:hidden fixed inset-0 z-40 bg-black/50"
                />
            )}

            {/* Sidebar (Drawer on mobile, fixed rail on desktop) */}
            <aside
                className={`
                    fixed top-0 left-0 z-50 h-dvh overflow-hidden
                    transition-all duration-300 ease-in-out
                    ${collapsed ? 'md:w-20' : 'md:w-64'} w-64
                    ${mobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
                    bg-lavender-smoke dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800
                `}
            >
                <div className="flex flex-col h-full py-4">
                    {/* Logo + Mobile Close */}
                    <div className="flex items-center justify-between px-4 mb-3 shrink-0">
                        <Link
                            href="/dashboard"
                            className={`flex items-center gap-2 ${collapsed ? 'md:mx-auto' : ''}`}
                        >
                            <Image
                                src="/images/logo.jpeg"
                                alt="Logo"
                                width={120}
                                height={120}
                                className={`rounded-full shrink-0 ${collapsed ? 'md:size-11 size-12' : 'size-12'}`}
                            />
                            {!collapsed && (
                                <span className="text-sm font-semibold text-white dark:text-slate-100 md:hidden">
                                    Expense Manager
                                </span>
                            )}
                        </Link>

                        <button
                            type="button"
                            onClick={() => setMobileOpen(false)}
                            aria-label="Close navigation menu"
                            className="md:hidden p-1.5 rounded-lg text-white dark:text-slate-300 hover:bg-storm-blue dark:hover:bg-slate-800"
                        >
                            <X size={18} />
                        </button>
                    </div>

                    {/* Desktop Collapse Toggle */}
                    <div className="px-3 mb-3 hidden md:block shrink-0">
                        <button
                            type="button"
                            onClick={() => setCollapsed(!collapsed)}
                            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                            className={`
                                w-full flex items-center gap-3 px-3 py-2 rounded-lg
                                transition-all duration-200 text-white dark:text-slate-300
                                hover:bg-storm-blue dark:hover:bg-slate-800/60
                                ${collapsed ? 'justify-center' : ''}
                            `}
                        >
                            {collapsed ? <ArrowRightToLine size={18} /> : <ArrowLeftToLine size={18} />}
                            {!collapsed && <span className="text-sm font-medium">Collapse</span>}
                        </button>
                    </div>

                    {/* Navigation Links */}
                    <ul className="space-y-1 flex-1 min-h-0 px-3">
                        {navItems.map((item) => {
                            const isActive = pathname === item.href
                            const Icon = item.icon
                            return (
                                <li key={item.href}>
                                    <Link
                                        href={item.href}
                                        title={collapsed ? item.name : undefined}
                                        className={`
                                            flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200
                                            ${isActive
                                                ? 'bg-storm-blue dark:bg-slate-800 text-white font-medium'
                                                : 'text-white dark:text-slate-400 hover:bg-storm-blue dark:hover:bg-slate-800/50 hover:text-white dark:hover:text-slate-200'
                                            }
                                            ${collapsed ? 'md:justify-center' : ''}
                                        `}
                                    >
                                        <Icon size={19} className="shrink-0" />
                                        <span className={`text-sm whitespace-nowrap ${collapsed ? 'md:hidden' : ''}`}>
                                            {item.name}
                                        </span>
                                    </Link>
                                </li>
                            )
                        })}
                    </ul>

                    {/* Compact Bottom Section (fits without scrolling) */}
                    <div className="pt-3 border-t border-slate-200 dark:border-slate-800 px-3 shrink-0 space-y-2">
                        {/* User Card (expanded or mobile drawer) */}
                        {user && (
                            <div
                                className={`
                                    px-2.5 py-2 bg-slate-50 dark:bg-slate-800 rounded-lg
                                    ${collapsed ? 'md:hidden' : ''}
                                `}
                            >
                                <div className="flex items-center justify-between gap-2">
                                    <p className="text-xs font-medium text-slate-700 dark:text-slate-300 truncate">
                                        {user.username}
                                    </p>
                                    {isAdmin && (
                                        <span className="px-1.5 py-0.5 text-[10px] font-medium bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 rounded shrink-0">
                                            Admin
                                        </span>
                                    )}
                                </div>
                                <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                                    {user.email}
                                </p>
                            </div>
                        )}

                        {/* Compact Action Row */}
                        <div
                            className={`
                                flex items-center gap-1
                                ${collapsed ? 'md:flex-col md:gap-1.5' : 'justify-between'}
                            `}
                        >
                            {user && (
                                <div
                                    title={`${user.username} (${user.email})`}
                                    className={`
                                        hidden ${collapsed ? 'md:flex' : 'md:hidden'}
                                        w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-700
                                        items-center justify-center text-xs font-bold
                                        text-slate-700 dark:text-slate-200 shrink-0
                                    `}
                                >
                                    {user.username.charAt(0).toUpperCase()}
                                </div>
                            )}

                            {isAdmin && (
                                <Link
                                    href="/admin"
                                    title="Admin Panel"
                                    aria-label="Admin Panel"
                                    className={`
                                        flex items-center gap-2 px-2.5 py-2 rounded-lg transition-colors
                                        ${pathname === '/admin'
                                            ? 'bg-storm-blue dark:bg-slate-800 text-white'
                                            : 'text-white dark:text-slate-400 hover:bg-storm-blue dark:hover:bg-slate-800/60'
                                        }
                                    `}
                                >
                                    <Settings size={18} className="shrink-0" />
                                    <span className={`text-xs font-medium ${collapsed ? 'md:hidden' : ''}`}>
                                        Admin
                                    </span>
                                </Link>
                            )}

                            <div className={collapsed ? 'md:hidden' : ''}>
                                <ThemeToggle />
                            </div>

                            <button
                                type="button"
                                onClick={handleLogout}
                                disabled={isLoading}
                                title={isLoading ? 'Logging out...' : 'Logout'}
                                aria-label={isLoading ? 'Logging out...' : 'Logout'}
                                className="flex items-center gap-2 px-2.5 py-2 rounded-lg text-white dark:text-slate-400 hover:bg-red-500/20 hover:text-red-300 transition-colors disabled:opacity-50"
                            >
                                <LogOut size={18} className="shrink-0" />
                                <span className={`text-xs font-medium ${collapsed ? 'md:hidden' : ''}`}>
                                    {isLoading ? '...' : 'Logout'}
                                </span>
                            </button>
                        </div>

                        {!collapsed && (
                            <p className="text-[10px] text-white/80 dark:text-slate-500 text-center">
                                v0.1.0 • Expense Manager
                            </p>
                        )}
                    </div>
                </div>
            </aside>
        </>
    )
}
