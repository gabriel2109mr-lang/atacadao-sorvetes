"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Navbar } from "@/components/custom/navbar";
import { Footer } from "@/components/custom/footer";
import { ShoppingCart, Store, Package, TrendingUp, Star, Heart, MessageCircle } from "lucide-react";

export default function Home() {
  const featuredProducts = [
    {
      id: 1,
      name: "Sorvete de Chocolate 2L",
      price: 24.90,
      image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&h=400&fit=crop",
      badge: "Mais Vendido"
    },
    {
      id: 2,
      name: "Picolé de Morango",
      price: 3.50,
      image: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=400&h=400&fit=crop",
      badge: "Promoção"
    },
    {
      id: 3,
      name: "Sorvete de Creme 2L",
      price: 22.90,
      image: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=400&h=400&fit=crop",
      badge: "Lançamento"
    },
    {
      id: 4,
      name: "Picolé de Limão",
      price: 3.50,
      image: "https://images.unsplash.com/photo-1488900128323-21503983a07e?w=400&h=400&fit=crop",
      badge: "Destaque"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Banner */}
      <section className="relative bg-gradient-to-br from-red-500 via-yellow-400 to-blue-500 text-white py-20 md:py-32">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in">
            🍦 Picolés e Sorvetes
          </h1>
          <p className="text-xl md:text-3xl mb-8 text-yellow-100">
            Sabores para todos os gostos
          </p>
          <p className="text-lg md:text-xl mb-12 max-w-2xl mx-auto">
            Direto da fábrica para você! Qualidade, variedade e preços imbatíveis.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/produtos">
              <Button size="lg" className="bg-white text-red-600 hover:bg-yellow-50 text-lg px-8 py-6">
                <Package className="w-5 h-5 mr-2" />
                Conheça nossa linha de produtos
              </Button>
            </Link>
            <Link href="/unidades">
              <Button size="lg" variant="outline" className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-blue-600 text-lg px-8 py-6">
                <Store className="w-5 h-5 mr-2" />
                Mega lojas pelo Brasil
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-r from-yellow-50 to-red-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <Card className="text-center border-none shadow-xl bg-white hover:scale-105 transition-transform">
              <CardContent className="pt-6">
                <div className="text-5xl mb-4">🏆</div>
                <h3 className="text-3xl font-bold text-red-600 mb-2">Líder</h3>
                <p className="text-gray-600">Maior da América Latina</p>
              </CardContent>
            </Card>

            <Card className="text-center border-none shadow-xl bg-white hover:scale-105 transition-transform">
              <CardContent className="pt-6">
                <div className="text-5xl mb-4">🏪</div>
                <h3 className="text-3xl font-bold text-yellow-600 mb-2">+1300</h3>
                <p className="text-gray-600">Pontos de vendas</p>
              </CardContent>
            </Card>

            <Card className="text-center border-none shadow-xl bg-white hover:scale-105 transition-transform">
              <CardContent className="pt-6">
                <div className="text-5xl mb-4">🍨</div>
                <h3 className="text-3xl font-bold text-blue-600 mb-2">+100</h3>
                <p className="text-gray-600">Variações de produtos</p>
              </CardContent>
            </Card>

            <Card className="text-center border-none shadow-xl bg-white hover:scale-105 transition-transform">
              <CardContent className="pt-6">
                <div className="text-5xl mb-4">💰</div>
                <h3 className="text-3xl font-bold text-red-600 mb-2">Preço</h3>
                <p className="text-gray-600">Direto da fábrica</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Produtos em Destaque</h2>
          <p className="text-xl text-gray-600">Os favoritos dos nossos clientes</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <Card key={product.id} className="overflow-hidden hover:shadow-2xl transition-all duration-300 hover:scale-105 border-2 border-yellow-200">
              <div className="relative">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-48 object-cover"
                />
                <span className="absolute top-2 right-2 bg-gradient-to-r from-red-500 to-yellow-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                  {product.badge}
                </span>
              </div>
              <CardContent className="p-4">
                <h3 className="font-bold text-lg mb-2 text-gray-800">{product.name}</h3>
                <p className="text-2xl font-bold text-red-600 mb-4">
                  R$ {product.price.toFixed(2)}
                </p>
                <Button className="w-full bg-gradient-to-r from-red-500 to-yellow-500 hover:from-red-600 hover:to-yellow-600 text-white">
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  Adicionar ao Carrinho
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/produtos">
            <Button size="lg" className="bg-gradient-to-r from-red-600 to-yellow-500 hover:from-red-700 hover:to-yellow-600 text-white text-lg px-8 py-6">
              Ver todos os produtos
            </Button>
          </Link>
        </div>
      </section>

      {/* Instagram Feed Section */}
      <section className="py-16 bg-gradient-to-r from-blue-50 to-yellow-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Siga-nos no Instagram</h2>
            <p className="text-xl text-gray-600">@atacadaosorvetes</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div key={i} className="relative aspect-square overflow-hidden rounded-lg group cursor-pointer">
                <img
                  src={`https://images.unsplash.com/photo-1560008511-4e9b6e4e8f0d?w=400&h=400&fit=crop&sig=${i}`}
                  alt={`Instagram post ${i}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-red-900/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-4">
                  <div className="flex gap-4 text-white">
                    <span className="flex items-center gap-1">
                      <Heart className="w-5 h-5" /> 234
                    </span>
                    <span className="flex items-center gap-1">
                      <MessageCircle className="w-5 h-5" /> 12
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <Button size="lg" variant="outline" className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white">
              Seguir no Instagram
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-red-600 to-yellow-500 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Pronto para experimentar?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Faça seu pedido agora e receba em casa com entrega rápida!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/produtos">
              <Button size="lg" className="bg-white text-red-600 hover:bg-yellow-50 text-lg px-8 py-6">
                Fazer Pedido
              </Button>
            </Link>
            <Link href="/contato">
              <Button size="lg" variant="outline" className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-blue-600 text-lg px-8 py-6">
                Fale Conosco
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* WhatsApp Float Button */}
      <a
        href="https://wa.me/5511999999999"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-green-500 text-white p-4 rounded-full shadow-2xl hover:bg-green-600 transition-all hover:scale-110 z-50"
      >
        <MessageCircle className="w-6 h-6" />
      </a>

      <Footer />
    </div>
  );
}
