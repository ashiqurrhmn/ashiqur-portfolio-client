"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { portfolioData } from "@/lib/data";

export default function Footer() {
  const [name, setName] = useState("Ashiqur Rahman");

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/personal-info`)
      .then((res) => res.json())
      .then((data) => {
        if (data && data.name) {
          setName(data.name);
        }
      })
      .catch((err) => console.error("Failed to fetch name for footer", err));
  }, []);

  return (
    <footer className="footer-area">
      <div className="max-w-[1170px] mx-auto px-4 sm:px-5">
        <div className="footer-content text-center">
          <Link href="/" className="logo inline-block">
            <Image src="/assets/logo2.png" alt="Logo" width={250} height={150} />
          </Link>
          <ul className="footer-menu">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/about">About</Link></li>
            <li><Link href="/works">Works</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
          <p className="copyright">
            &copy; All rights reserved by <span>{name}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
