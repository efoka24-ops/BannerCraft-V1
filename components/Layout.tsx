import { ReactNode, useState } from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Button } from '@/components/ui/button';
import { Sparkles, Menu, X } from 'lucide-react';

interface LayoutProps {
  children: ReactNode;
  currentPageName: string;
}

export default function Layout({ children, currentPageName }: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isEditorPage = currentPageName === 'Editor';

  const navLinks = [
    { name: 'Accueil', page: 'Home' },
    { name: 'Éditeur', page: 'Editor' },
    { name: 'Templates', page: 'Templates' },
    { name: 'Tarifs', page: 'Pricing' }
  ];

  // Don't show layout on editor page (it has its own header)
  if (isEditorPage) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6">
          <nav className="h-16 flex items-center justify-between">
            {/* Logo */}
            <Link to={createPageUrl('Home')} className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center shadow-lg shadow-violet-200">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">BannerCraft</span>
            </Link>

            {/* Desktop nav */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.page}
                  to={createPageUrl(link.page)}
                  className={`text-sm font-medium transition-colors ${
                    currentPageName === link.page
                      ? 'text-violet-600'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* CTA */}
            <div className="hidden md:flex items-center gap-4">
              <Link to={createPageUrl('Editor')}>
                <Button className="bg-gray-900 hover:bg-gray-800 text-white rounded-full h-10 px-6 shadow-lg shadow-gray-900/10">
                  Créer une bannière
                </Button>
              </Link>
            </div>

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 text-gray-600" />
              ) : (
                <Menu className="w-6 h-6 text-gray-600" />
              )}
            </button>
          </nav>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 py-4">
            <div className="max-w-6xl mx-auto px-6 space-y-3">
              {navLinks.map((link) => (
                <Link
                  key={link.page}
                  to={createPageUrl(link.page)}
                  className={`block py-2 text-base font-medium ${
                    currentPageName === link.page ? 'text-violet-600' : 'text-gray-600'
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to={createPageUrl('Editor')}
                onClick={() => setMobileMenuOpen(false)}
              >
                <Button className="w-full mt-4 bg-gray-900 hover:bg-gray-800 text-white rounded-full h-12">
                  Créer une bannière
                </Button>
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Main content */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12">
            {/* Brand */}
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold">BannerCraft</span>
              </div>
              <p className="text-gray-400 max-w-sm">
                Créez des bannières professionnelles pour vos réseaux sociaux en quelques secondes. Sans inscription,
                sans compétences en design.
              </p>
            </div>

            {/* Links */}
            <div>
              <h4 className="font-semibold mb-4">Produit</h4>
              <ul className="space-y-2">
                <li>
                  <Link
                    to={createPageUrl('Editor')}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    Éditeur
                  </Link>
                </li>
                <li>
                  <Link
                    to={createPageUrl('Templates')}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    Templates
                  </Link>
                </li>
                <li>
                  <Link
                    to={createPageUrl('Pricing')}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    Tarifs
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2">
                <li>
                  <span className="text-gray-400 hover:text-white transition-colors cursor-pointer">Contact</span>
                </li>
                <li>
                  <span className="text-gray-400 hover:text-white transition-colors cursor-pointer">FAQ</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-400 text-sm">© 2024 BannerCraft. Tous droits réservés.</p>
            <div className="flex items-center gap-6 text-sm text-gray-400">
              <span className="hover:text-white cursor-pointer">Conditions d'utilisation</span>
              <span className="hover:text-white cursor-pointer">Confidentialité</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
