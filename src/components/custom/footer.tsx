import Link from "next/link";
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gradient-to-r from-blue-900 to-red-900 text-white mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Sobre */}
          <div>
            <h3 className="text-xl font-bold mb-4">Atacadão de Sorvetes</h3>
            <p className="text-yellow-200 text-sm">
              Os melhores sorvetes e picolés direto da fábrica para você. Sabores para todos os gostos!
            </p>
          </div>

          {/* Links Rápidos */}
          <div>
            <h3 className="text-xl font-bold mb-4">Links Rápidos</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/produtos" className="text-yellow-200 hover:text-white transition-colors">
                  Produtos
                </Link>
              </li>
              <li>
                <Link href="/promocoes" className="text-yellow-200 hover:text-white transition-colors">
                  Promoções
                </Link>
              </li>
              <li>
                <Link href="/unidades" className="text-yellow-200 hover:text-white transition-colors">
                  Nossas Unidades
                </Link>
              </li>
              <li>
                <Link href="/sobre" className="text-yellow-200 hover:text-white transition-colors">
                  Sobre Nós
                </Link>
              </li>
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h3 className="text-xl font-bold mb-4">Contato</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2 text-yellow-200">
                <Phone className="w-4 h-4" />
                (11) 1234-5678
              </li>
              <li className="flex items-center gap-2 text-yellow-200">
                <Mail className="w-4 h-4" />
                contato@atacadaosorvetes.com.br
              </li>
              <li className="flex items-center gap-2 text-yellow-200">
                <MapPin className="w-4 h-4" />
                São Paulo, SP
              </li>
            </ul>
          </div>

          {/* Redes Sociais */}
          <div>
            <h3 className="text-xl font-bold mb-4">Redes Sociais</h3>
            <div className="flex gap-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-blue-600 p-3 rounded-full hover:bg-blue-700 transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-red-600 p-3 rounded-full hover:bg-red-700 transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-blue-400 p-3 rounded-full hover:bg-blue-500 transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-yellow-700 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-yellow-200">
          <p>© 2024 Atacadão de Sorvetes. Todos os direitos reservados.</p>
          <div className="flex gap-4">
            <Link href="/privacidade" className="hover:text-white transition-colors">
              Política de Privacidade
            </Link>
            <Link href="/termos" className="hover:text-white transition-colors">
              Termos de Uso
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
