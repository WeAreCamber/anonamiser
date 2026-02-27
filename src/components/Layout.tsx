import { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Sidebar } from './Sidebar';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen p-4 md:p-8 max-w-6xl mx-auto">
      <header className="mb-6 border-b-4 border-black pb-4 text-center">
        <h1 className="text-5xl md:text-7xl mb-2 font-serif tracking-tighter">A-non-AI-miser</h1>
        <p className="text-xl font-mono bg-yellow-200 inline-block px-2 border border-black transform -rotate-1">
          100% AI-free. 100% furious. One grumpy man's war on the algorithm.
        </p>
        
        <nav className="mt-6 flex justify-center gap-4 text-lg font-bold">
          <Link to="/" className="border-2 border-outset bg-[#C0C0C0] px-4 py-1 hover:bg-[#e0e0e0] no-underline text-black active:border-inset">
            HOME
          </Link>
          <Link to="/about" className="border-2 border-outset bg-[#C0C0C0] px-4 py-1 hover:bg-[#e0e0e0] no-underline text-black active:border-inset">
            ABOUT THE MISER
          </Link>
          <a href="#" className="border-2 border-outset bg-[#C0C0C0] px-4 py-1 hover:bg-[#e0e0e0] no-underline text-black active:border-inset opacity-50 cursor-not-allowed" title="I don't do email">
            CONTACT (BROKEN)
          </a>
        </nav>
      </header>

      <div className="flex flex-col md:flex-row gap-6">
        <main className="flex-1 bg-white border-2 border-inset p-6 shadow-xl min-h-[500px]">
          {children}
        </main>
        <Sidebar />
      </div>

      <footer className="mt-8 text-center text-sm font-mono border-t-2 border-gray-400 pt-4">
        <p>© 1999-{new Date().getFullYear()} A-non-AI-miser. All rights reserved.</p>
        <p className="text-xs mt-1">Best viewed in Netscape Navigator 4.0 at 800x600 resolution.</p>
      </footer>
    </div>
  );
}