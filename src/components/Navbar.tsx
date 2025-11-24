"use client";

import CardNav from './CardNav';

const Navbar = () => {
    const items = [
        {
            label: "Main",
            bgColor: "#F5F2EB", // brand-cloud
            textColor: "#374375", // brand-navy
            links: [
                { label: "Home", href: "/", ariaLabel: "Home" },
                { label: "About", href: "/about", ariaLabel: "About" }
            ]
        },
        {
            label: "Work",
            bgColor: "#E1E5EE", // brand-periwinkle
            textColor: "#374375", // brand-navy
            links: [
                { label: "Profile", href: "/profile", ariaLabel: "Profile" },
                { label: "Buy Project", href: "/buy-project", ariaLabel: "Buy Project" }
            ]
        },
        {
            label: "Connect",
            bgColor: "#374375", // brand-navy
            textColor: "#F5F2EB", // brand-cloud
            links: [
                { label: "Contact", href: "/contact", ariaLabel: "Contact" }
            ]
        }
    ];

    return (
        <CardNav
            items={items}
            baseColor="rgba(245, 242, 235, 0.8)" // brand-cloud with opacity
            menuColor="#374375" // brand-navy
            buttonBgColor="#374375" // brand-navy
            buttonTextColor="#F5F2EB" // brand-cloud
            ease="power3.out"
        />
    );
};

export default Navbar;
