"use client";

import { Navbar } from "@/components/custom/navbar";
import { Footer } from "@/components/custom/footer";
import { Card, CardContent } from "@/components/ui/card";
import { Award, Users, Heart, Leaf } from "lucide-react";

export default function SobrePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Header */}
      <section className="bg-gradient-to-r from-red-500 to-yellow-500 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Sobre Nós</h1>
          <p className="text-xl text-yellow-100">Conheça nossa história e valores</p>
        </div>
      </section>

      {/* História */}
      <section className="py-16 container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Nossa História</h2>
          <div className="prose prose-lg max-w-none text-gray-700 space-y-4">
            <p>
              O <strong>Atacadão de Sorvetes</strong> nasceu com a missão de levar alegria e sabor para todas as famílias brasileiras. 
              Fundada há mais de 30 anos, nossa empresa começou como uma pequena fábrica de sorvetes artesanais e cresceu 
              para se tornar uma das maiores redes de distribuição de sorvetes e picolés da América Latina.
            </p>
            <p>
              Hoje, contamos com mais de 100 lojas espalhadas por 14 estados brasileiros e mais de 1.300 pontos de venda, 
              oferecendo mais de 100 variações de produtos. Nossa filosofia é simples: qualidade premium direto da fábrica 
              para o consumidor, com preços justos e acessíveis.
            </p>
            <p>
              Acreditamos que momentos doces merecem ser compartilhados, e por isso trabalhamos incansavelmente para 
              garantir que cada produto que sai de nossas fábricas leve não apenas sabor, mas também felicidade para 
              nossos clientes.
            </p>
          </div>
        </div>
      </section>

      {/* Valores */}
      <section className="py-16 bg-gradient-to-r from-yellow-50 to-red-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-800 mb-12 text-center">Nossos Valores</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center border-none shadow-xl hover:scale-105 transition-transform">
              <CardContent className="pt-8 pb-8">
                <div className="bg-gradient-to-r from-red-500 to-yellow-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">Qualidade</h3>
                <p className="text-gray-600">
                  Ingredientes premium e processos rigorosos de controle de qualidade
                </p>
              </CardContent>
            </Card>

            <Card className="text-center border-none shadow-xl hover:scale-105 transition-transform">
              <CardContent className="pt-8 pb-8">
                <div className="bg-gradient-to-r from-blue-500 to-red-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">Diversidade</h3>
                <p className="text-gray-600">
                  Compromisso com inclusão e respeito à diversidade em todas as formas
                </p>
              </CardContent>
            </Card>

            <Card className="text-center border-none shadow-xl hover:scale-105 transition-transform">
              <CardContent className="pt-8 pb-8">
                <div className="bg-gradient-to-r from-yellow-500 to-red-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">Paixão</h3>
                <p className="text-gray-600">
                  Amor pelo que fazemos e dedicação em cada produto que criamos
                </p>
              </CardContent>
            </Card>

            <Card className="text-center border-none shadow-xl hover:scale-105 transition-transform">
              <CardContent className="pt-8 pb-8">
                <div className="bg-gradient-to-r from-blue-500 to-yellow-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Leaf className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">Sustentabilidade</h3>
                <p className="text-gray-600">
                  Compromisso com o meio ambiente e práticas sustentáveis
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Missão, Visão e Valores */}
      <section className="py-16 container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="border-2 border-yellow-200 hover:shadow-xl transition-shadow">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-red-600 mb-4">Missão</h3>
              <p className="text-gray-700">
                Proporcionar momentos de alegria e sabor para todas as famílias brasileiras, 
                oferecendo produtos de qualidade premium com preços acessíveis, direto da fábrica 
                para o consumidor.
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 border-yellow-200 hover:shadow-xl transition-shadow">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-blue-600 mb-4">Visão</h3>
              <p className="text-gray-700">
                Ser a marca de sorvetes mais amada do Brasil, reconhecida pela qualidade excepcional, 
                variedade de sabores e compromisso com a satisfação dos nossos clientes.
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 border-yellow-200 hover:shadow-xl transition-shadow">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-yellow-600 mb-4">Compromisso ESG</h3>
              <p className="text-gray-700">
                Atuamos com responsabilidade ambiental, social e de governança, promovendo 
                práticas sustentáveis, inclusão social e transparência em todas as nossas operações.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Números */}
      <section className="py-16 bg-gradient-to-r from-red-600 to-yellow-500 text-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 text-center">Atacadão de Sorvetes em Números</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <p className="text-5xl font-bold mb-2">30+</p>
              <p className="text-yellow-100">Anos de História</p>
            </div>
            <div className="text-center">
              <p className="text-5xl font-bold mb-2">+100</p>
              <p className="text-yellow-100">Lojas Próprias</p>
            </div>
            <div className="text-center">
              <p className="text-5xl font-bold mb-2">+1300</p>
              <p className="text-yellow-100">Pontos de Venda</p>
            </div>
            <div className="text-center">
              <p className="text-5xl font-bold mb-2">+100</p>
              <p className="text-yellow-100">Sabores Diferentes</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
