"use client";
import { useAppContext } from "@/context/AppContext";
import { assets } from "@/public/data";
import { useClerk, UserButton } from "@clerk/nextjs";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useState } from "react";

const Header = () => {
  const { getCartCount, isSeller, router, user } = useAppContext();
  const [open, setOpen] = useState(false);
  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Collection", href: "/collection" },
    { name: "Contact", href: "/contact" },
  ];

  const BasketIcon = () => {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        width="15"
        height="15"
        color="#000000"
        fill="none"
      >
        <path
          d="M8 7L16 7"
          stroke="#141B34"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M8 11L12 11"
          stroke="#141B34"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M13 21.5V21C13 18.1716 13 16.7574 13.8787 15.8787C14.7574 15 16.1716 15 19 15H19.5M20 13.3431V10C20"
          stroke="#141B34"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  };

  const pathname = usePathname();
  const { openSignIn } = useClerk();

  const isHomePage = pathname === "/";

  return (
    <nav
      className={`${!isHomePage && "bg-white"} max-padd-container absolute top-0 left-0 right-0 w-full flex items-center justify-between py-4 transition-all`}
    >
      {/* Logo */}
      <Link href={"/"} className="flex gap-1">
        <Image src={assets.logo} height={33} width={33} alt="LogoIcon" />
        <h3 className="text-2xl hidden sm:block">
          Shopda<span className="text-destructive font-bold">zz</span>
        </h3>
      </Link>

      {/* Desktop Menu */}
      <div className="hidden sm:flex">
        <div className="hidden sm:flex gap-4 md:gap-12 mr-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`relative pb-1 font-medium ${pathname === link.href && "border-b border-destructive text-destructive"}`}
            >
              {link.name}
            </Link>
          ))}
        </div>
        {isSeller && (
          <button
            onClick={() => router.push("/seller")}
            className="h-5 px-3 text-sm bg-transparent ring-1 ring-destructive text-black rounded-full lg:ml-4 mt-0.5 cursor-pointer"
          >
            Seller
          </button>
        )}
      </div>

      <div className="flex items-center gap-3 lg:gap-8">
        {/* Menu */}
        <button
          onClick={() => (open ? setOpen(false) : setOpen(true))}
          aria-label="Menu"
          className="sm:hidden"
        >
          <Image src={assets.menu} height={25} width={25} alt="menuIcon" />
        </button>
        {/* Search */}
        <Image
          src={"/search.svg"}
          height={25}
          width={25}
          alt="searchIcon"
          className="hidden sm:block"
        />
        {/* Cart */}
        <Link href={"/cart"} className="relative cursor-pointer">
          <Image
            src={assets.basket}
            height={25}
            width={25}
            alt="cartIcon"
            className="hidden sm:block"
          />
          <button className="absolute -top-3 -right-2 text-xs text-white bg-destructive w-[18px] h-[18px] rounded-full">
            {getCartCount()}
          </button>
        </Link>
        {/* User/Auth */}
        {user ? (
          <UserButton>
            <UserButton.MenuItems>
              <UserButton.Action
                label="My Orders"
                labelIcon={<BasketIcon />}
                onClick={() => router.push("/my-orders")}
              />
            </UserButton.MenuItems>
          </UserButton>
        ) : (
          <button
            onClick={openSignIn}
            className="btn-destructive flexCenter gap-1 px-4"
          >
            <Image
              src={assets.user}
              height={19}
              width={19}
              alt="userIcon"
              className="invert-100"
            />
            Login
          </button>
        )}
      </div>

      {/* Mobile Menu */}
      <div
        className={`${open ? "flex" : "hidden"} absolute top-[60px] left-0 w-full bg-white shadow-md py-4 flex-col items-start px-5 text-sm md:hidden`}
      >
        <div className="flex flex-col gap-4 mb-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`relative pb-1 font-medium ${pathname === link.href && "border-b border-destructive text-destructive"}`}
            >
              {link.name}
            </Link>
          ))}
        </div>
        {isSeller && (
          <button
            onClick={() => router.push("/seller")}
            className="h-5 px-3 text-sm bg-transparent ring-1 ring-destructive text-black rounded-full lg:ml-4 mt-0.5 cursor-pointer"
          >
            Seller
          </button>
        )}
      </div>
    </nav>
  );
};

export default Header;
