"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

const Header = () => {
    const pathname = usePathname();

    return (
        <header>
            <div className="main-container inner">
                <Link href="/">
                    <Image src="/logo.svg" alt="CoinPulse" width={132} height={40} />
                </Link>

                <nav className="flex gap-4 items-center">
                    <Link
                        href="/"
                        className={`nav-link ${pathname === "/" ? "is-active" : ""} is-home`}
                    >
                        Home
                    </Link>
                    <p>Search Modal</p>
                    <Link
                        href="/coins"
                        className={`nav-link ${pathname === "/coins" ? "is-active" : ""}`}
                    >
                        All Coins
                    </Link>
                </nav>
            </div>
        </header>
    );
};

export default Header;