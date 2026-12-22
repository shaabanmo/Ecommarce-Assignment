"use client";
import { signOut, useSession } from "next-auth/react";
import Link from "next/link";

export default function Navbar() {
  const { status } = useSession();
  return <nav className="border-b bg-amber-400 px-5 py-3 text-black" aria-label="Main navigation">
    <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-5">
      <Link href="/" className="font-bold">Route Store</Link>
      <Link href="/">Home</Link>
      <Link href="/brands">Brands</Link>
      <Link href="/categories">Categories</Link>
      {status === "authenticated" && <>
        <Link href="/basket">Cart</Link>
        <button className="underline" onClick={() => signOut()}>Log out</button>
      </>}
      {status === "unauthenticated" && <>
        <Link href="/login">Login</Link>
        <Link href="/register">Register</Link>
      </>}
    </div>
  </nav>;
}
