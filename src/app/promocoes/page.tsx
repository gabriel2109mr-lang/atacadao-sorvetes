"use client";

import { Navbar } from "@/components/custom/navbar";
import { Footer } from "@/components/custom/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ShoppingCart, Tag, TrendingUp } from "lucide-react";

export default function PromocoesPage() {
  const promocoes = [
    {
      id: 1,
      nome: "Combo Família Especial",
      descricao: "4 potes de 2L + 10 picolés sortidos",
      precoOriginal: 129.90,
      precoPromocional: 99.90,
      desconto: 23,
      image: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=600&h=400&fit=crop",
      validade: "Válido até 31/12/2024"
    },
    {
      id: 2,
      nome: "Mega Combo Picolés",
      descricao: "50 picolés sortidos - sabores variados",
      precoOriginal: 199.90,
      precoPromocional: 149.90,
      desconto: 25,
      image: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=600&h=400&fit=crop",
      validade: "Válido até 31/12/2024"
    },
    {
      id: 3,
      nome: "Kit Festa Infantil",
      descricao: "6 potes de 2L + 30 picolés + 20 copinhos",
      precoOriginal: 249.90,
      precoPromocional: 189.90,
      desconto: 24,
      image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600&h=400&fit=crop",
      validade: "Válido até 31/12/2024"
    },
    {
      id: 4,
      nome: "Combo Verão",
      descricao: "3 potes de 2L de sabores cítricos",
      precoOriginal: 79.90,
      precoPromocional: 59.90,
      desconto: 25,
      image: "https://images.unsplash.com/photo-1488900128323-21503983a07e?w=600&h=400&fit=crop",
      validade: "Válido até 31/12/2024"
    },
    {
      id: 5,
      nome: "Super Combo Chocolate",
      descricao: "5 potes de 2L de sabores com chocolate",
      precoOriginal: 139.90,
      precoPromocional: 109.90,
      desconto: 21,
      image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600&h=400&fit=crop",
      validade: "Válido até 31/12/2024"
    },
    {
      id: 6,
      nome: "Combo Executivo",
      descricao: "2 potes de 2L + 5 picolés gourmet",
      precoOriginal: 69.90,
      precoPromocional: 54.90,
      desconto: 21,
      image: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=600&h=400&fit=crop",
      validade: "Válido até 31/12/2024"
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Header */}
      <section className="bg-gradient-to-r from-red-500 to-yellow-500 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <div className="inline-block bg-blue-600 text-white px-6 py-2 rounded-full font-bold text-lg mb-4 animate-pulse">
            🔥 PROMOÇÕES IMPERDÍVEIS
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Ofertas Especiais</h1>
          <p className="text-xl text-yellow-100">Economize até 25% em combos selecionados!</p>
        </div>
      </section>

      {/* Destaques */}
      <section className="py-12 bg-gradient-to-r from-yellow-50 to-red-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="text-center border-none shadow-lg bg-white">
              <CardContent className="pt-6 pb-6">
                <Tag className="w-12 h-12 mx-auto mb-3 text-red-500" />
                <h3 className="text-xl font-bold text-gray-800 mb-2">Descontos até 25%</h3>
                <p className="text-gray-600">Nos melhores combos</p>
              </CardContent>
            </Card>

            <Card className="text-center border-none shadow-lg bg-white">
              <CardContent className="pt-6 pb-6">
                <TrendingUp className="w-12 h-12 mx-auto mb-3 text-blue-600" />
                <h3 className="text-xl font-bold text-gray-800 mb-2">Frete Grátis</h3>
                <p className="text-gray-600">Acima de R$ 150,00</p>
              </CardContent>
            </Card>

            <Card className="text-center border-none shadow-lg bg-white">
              <CardContent className="pt-6 pb-6">
                <ShoppingCart className="w-12 h-12 mx-auto mb-3 text-yellow-500" />
                <h3 className="text-xl font-bold text-gray-800 mb-2">Entrega Rápida</h3>
                <p className="text-gray-600">Em até 24 horas</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Promoções */}
      <section className="py-16 container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Combos em Promoção</h2>
          <p className="text-xl text-gray-600">Aproveite enquanto durarem os estoques!</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {promocoes.map((promo) => (
            <Card key={promo.id} className="overflow-hidden hover:shadow-2xl transition-all duration-300 hover:scale-105 border-2 border-yellow-200">
              <div className="relative">
                <img
                  src={promo.image}
                  alt={promo.nome}
                  className="w-full h-56 object-cover"
                />
                <div className="absolute top-4 right-4 bg-red-600 text-white px-4 py-2 rounded-full font-bold text-lg shadow-lg">
                  -{promo.desconto}%
                </div>
              </div>
              <CardContent className="p-6">
                <h3 className="font-bold text-xl mb-2 text-gray-800">{promo.nome}</h3>
                <p className="text-gray-600 mb-4">{promo.descricao}</p>
                
                <div className="mb-4">
                  <p className="text-gray-500 line-through text-sm">
                    De: R$ {promo.precoOriginal.toFixed(2)}
                  </p>
                  <p className="text-3xl font-bold text-red-600">
                    Por: R$ {promo.precoPromocional.toFixed(2)}
                  </p>
                  <p className="text-sm text-green-600 font-semibold mt-1">
                    Economize R$ {(promo.precoOriginal - promo.precoPromocional).toFixed(2)}
                  </p>
                </div>

                <p className="text-xs text-gray-500 mb-4">{promo.validade}</p>

                <Button className="w-full bg-gradient-to-r from-red-500 to-yellow-500 hover:from-red-600 hover:to-yellow-600 text-lg py-6">
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  Adicionar ao Carrinho
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-red-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Não perca essas ofertas!</h2>
          <p className="text-xl mb-8 text-yellow-100">
            Promoções válidas enquanto durarem os estoques
          </p>
          <Button size="lg" className="bg-white text-red-600 hover:bg-yellow-50 text-lg px-8 py-6">
            Ver Todos os Produtos
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
