"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaHome, FaUser, FaEnvelope, FaCode, FaInfoCircle } from "react-icons/fa";

const Sidebar = () => {
    const pathname = usePathname();

    const links = [
        { href: "/", label: "Home", icon: <FaHome /> },
        { href: "/profile", label: "Profile", icon: <FaUser /> },
        { href: "/buy-project", label: "Projects", icon: <FaCode /> },
        { href: "/about", label: "About", icon: <FaInfoCircle /> },
        { href: "/contact", label: "Contact", icon: <FaEnvelope /> },
    ];

    return (
        <aside className="w-64 bg-brand-bg border-r-2 border-brand-border flex flex-col h-full p-4 hidden md:flex shrink-0">
            {/* Logo Area */}
            <div className="mb-8 p-4 border-2 border-brand-border bg-brand-card shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                <h1 className="text-2xl font-bold tracking-tighter flex items-center gap-2">
                    <span className="bg-brand-text text-brand-bg px-2 py-1 rounded-sm">&lt;/&gt;</span>
                    TICKMAN
                </h1>
            </div>

            {/* Navigation */}
            <nav className="flex-1">
                <ul className="space-y-4">
                    {links.map((link) => {
                        const isActive = pathname === link.href;
                        return (
                            <li key={link.href}>
                                <Link
                                    href={link.href}
                                    className={`flex items-center gap-3 px-4 py-3 border-2 border-transparent transition-all duration-200
                    ${isActive
                                            ? "bg-brand-text text-brand-bg font-bold shadow-[4px_4px_0px_0px_rgba(0,0,0,0.5)]"
                                            : "hover:border-brand-border hover:bg-brand-card hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
                                        }`}
                                >
                                    <span className="text-lg">{link.icon}</span>
                                    <span>{link.label}</span>
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </nav>

            {/* Footer / Extra */}
            <div className="mt-auto p-4 border-t-2 border-brand-border">
                <p className="text-xs opacity-70">© 2025 TICKMAN</p>
            </div>
        </aside>
    );
};

export default Sidebar;
