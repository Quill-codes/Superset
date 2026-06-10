"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 z-50 w-full transition-all bg-black/80 backdrop-blur-md border-b border-dark-iron">
        <div className="max-w-[1440px] mx-auto flex h-20 items-center justify-between px-10">
          {/* Left: Hamburger */}
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsMenuOpen(true)}
              className="flex items-center gap-3 text-white hover:text-cyan-pulse transition-colors outline-none"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="square" strokeLinejoin="miter">
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
              </svg>
              <span className="text-caption tracking-wide">MENU</span>
            </button>
          </div>
          
          {/* Center: Brand */}
          <div className="absolute left-1/2 -translate-x-1/2">
            <Link href="/" className="text-h4 font-bold tracking-widest text-white hover:text-lambo-gold transition-colors">
              SUPERSET
            </Link>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-6">
            <Link href="/dashboard" className="hidden sm:inline-flex text-caption tracking-wide hover:text-cyan-pulse transition-colors">
              DASHBOARD
            </Link>
            <div className="h-10 w-10 bg-charcoal border border-ash/30 flex items-center justify-center text-label font-bold text-white uppercase">
              US
            </div>
          </div>
        </div>
      </header>

      {/* Full Screen Menu Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-[100] bg-black text-white flex flex-col">
          <div className="max-w-[1440px] w-full mx-auto flex h-20 items-center justify-between px-10 border-b border-dark-iron">
            <button 
              onClick={() => setIsMenuOpen(false)}
              className="flex items-center gap-3 text-white hover:text-lambo-gold transition-colors outline-none"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="square" strokeLinejoin="miter">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
              <span className="text-caption tracking-wide">CLOSE</span>
            </button>
          </div>
          
          <div className="flex-1 overflow-y-auto px-10 py-16 max-w-[1440px] w-full mx-auto flex flex-col md:flex-row gap-16">
            <nav className="flex flex-col gap-8 text-h3 md:text-h2 font-normal tracking-wide">
              <Link onClick={() => setIsMenuOpen(false)} href="/" className="hover:text-lambo-gold transition-colors">HOME</Link>
              <Link onClick={() => setIsMenuOpen(false)} href="/dashboard" className="hover:text-lambo-gold transition-colors">DASHBOARD</Link>
              <Link onClick={() => setIsMenuOpen(false)} href="/workouts" className="hover:text-lambo-gold transition-colors">WORKOUTS</Link>
              <Link onClick={() => setIsMenuOpen(false)} href="/measurements" className="hover:text-lambo-gold transition-colors">MEASUREMENTS</Link>
              <Link onClick={() => setIsMenuOpen(false)} href="/ai-reports" className="hover:text-lambo-gold transition-colors">AI REPORTS</Link>
              <Link onClick={() => setIsMenuOpen(false)} href="/account" className="hover:text-cyan-pulse transition-colors mt-8">YOUR ACCOUNT</Link>
            </nav>
            
            <div className="flex flex-col gap-6 md:border-l md:border-dark-iron md:pl-16">
              <h3 className="text-caption text-ash tracking-widest mb-4">QUICK ACTIONS</h3>
              <Button variant="primary" className="justify-start w-full md:w-auto">LOG PROGRESS</Button>
              <Button variant="ghost" className="justify-start w-full md:w-auto">RECORD WORKOUT</Button>
              <Button variant="ghost" className="justify-start w-full md:w-auto mt-auto">SIGN OUT</Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
