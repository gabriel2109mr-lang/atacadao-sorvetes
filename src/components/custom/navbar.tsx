"use client";

import Link from "next/link";
import { ShoppingCart, Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/contexts/CartContext";

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { getTotalItems } = useCart();
  const cartCount = getTotalItems();

  return (
    <nav className="sticky top-0 z-50 bg-gradient-to-r from-red-600 to-yellow-500 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 text-2xl font-bold hover:scale-105 transition-transform">
            🍦 Atacadão de Sorvetes
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6">
            <Link href="/" className="hover:text-yellow-200 transition-colors">
              Início
            </Link>
            <Link href="/produtos" className="hover:text-yellow-200 transition-colors">
              Produtos
            </Link>
            <Link href="/promocoes" className="hover:text-yellow-200 transition-colors">
              Promoções
            </Link>
            <Link href="/unidades" className="hover:text-yellow-200 transition-colors">
              Unidades
            </Link>
            <Link href="/sobre" className="hover:text-yellow-200 transition-colors">
              Sobre Nós
            </Link>
            <Link href="/contato" className="hover:text-yellow-200 transition-colors">
              Contato
            </Link>
          </div>

          {/* Cart Button */}
          <Link href="/carrinho">
            <Button variant="secondary" className="relative hidden md:flex items-center gap-2 bg-white text-red-600 hover:bg-yellow-50">
              <ShoppingCart className="w-5 h-5" />
              Carrinho
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Button>
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link
              href="/"
              className="block py-2 hover:bg-red-700 px-2 rounded transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Início
            </Link>
            <Link
              href="/produtos"
              className="block py-2 hover:bg-red-700 px-2 rounded transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Produtos
            </Link>
            <Link
              href="/promocoes"
              className="block py-2 hover:bg-red-700 px-2 rounded transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Promoções
            </Link>
            <Link
              href="/unidades"
              className="block py-2 hover:bg-red-700 px-2 rounded transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Unidades
            </Link>
            <Link
              href="/sobre"
              className="block py-2 hover:bg-red-700 px-2 rounded transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Sobre Nós
            </Link>
            <Link
              href="/contato"
              className="block py-2 hover:bg-red-700 px-2 rounded transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Contato
            </Link>
            <Link
              href="/carrinho"
              className="block py-2 hover:bg-red-700 px-2 rounded transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              🛒 Carrinho ({cartCount})
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
