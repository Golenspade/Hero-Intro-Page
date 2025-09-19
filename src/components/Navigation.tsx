'use client';

import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<'home' | 'team' | 'ingredients' | 'projects' | 'contact'>('home');

  useEffect(() => {
    const ids = ['team', 'ingredients', 'projects', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id as typeof activeSection);
        });
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0.01 }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    const onScrollTop = () => {
      if (window.scrollY < 120) setActiveSection('home');
    };
    window.addEventListener('scroll', onScrollTop, { passive: true });
    onScrollTop();

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScrollTop);
    };
  }, []);

  const linkClass = (id: typeof activeSection) =>
    `px-3 py-2 rounded-md text-sm font-medium ${
      activeSection === id ? 'text-gray-900' : 'text-gray-600 hover:text-gray-900'
    }`;

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <span className="text-2xl font-bold text-gray-900">Margelo</span>
            </div>
          </div>

          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <a href="#" className={linkClass('home')} aria-current={activeSection === 'home' ? 'page' : undefined}>
                首页
              </a>
              <a href="#team" className={linkClass('team')} aria-current={activeSection === 'team' ? 'page' : undefined}>
                团队
              </a>
              <a href="#ingredients" className={linkClass('ingredients')} aria-current={activeSection === 'ingredients' ? 'page' : undefined}>
                技术栈
              </a>
              <a href="#projects" className={linkClass('projects')} aria-current={activeSection === 'projects' ? 'page' : undefined}>
                项目
              </a>
              <a href="#contact" className={linkClass('contact')} aria-current={activeSection === 'contact' ? 'page' : undefined}>
                联系我们
              </a>
            </div>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t border-gray-200">
            <a href="#" className="text-gray-600 hover:text-gray-900 block px-3 py-2 rounded-md text-base font-medium" onClick={closeMenu}>
              首页
            </a>
            <a href="#team" className="text-gray-600 hover:text-gray-900 block px-3 py-2 rounded-md text-base font-medium" onClick={closeMenu}>
              团队
            </a>
            <a href="#ingredients" className="text-gray-600 hover:text-gray-900 block px-3 py-2 rounded-md text-base font-medium" onClick={closeMenu}>
              技术栈
            </a>
            <a href="#projects" className="text-gray-600 hover:text-gray-900 block px-3 py-2 rounded-md text-base font-medium" onClick={closeMenu}>
              项目
            </a>
            <a href="#contact" className="text-gray-600 hover:text-gray-900 block px-3 py-2 rounded-md text-base font-medium" onClick={closeMenu}>
              联系我们
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
