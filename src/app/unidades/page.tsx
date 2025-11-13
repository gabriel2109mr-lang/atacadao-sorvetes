"use client";

import { Navbar } from "@/components/custom/navbar";
import { Footer } from "@/components/custom/footer";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Phone, Clock } from "lucide-react";

export default function UnidadesPage() {
  const unidades = [
    {
      id: 1,
      estado: "São Paulo",
      cidade: "São Paulo - Centro",
      endereco: "Rua das Flores, 123 - Centro",
      telefone: "(11) 1234-5678",
      horario: "Seg-Sáb: 8h-20h | Dom: 9h-18h"
    },
    {
      id: 2,
      estado: "São Paulo",
      cidade: "São Paulo - Zona Sul",
      endereco: "Av. Paulista, 456 - Bela Vista",
      telefone: "(11) 2345-6789",
      horario: "Seg-Sáb: 8h-20h | Dom: 9h-18h"
    },
    {
      id: 3,
      estado: "Rio de Janeiro",
      cidade: "Rio de Janeiro - Copacabana",
      endereco: "Av. Atlântica, 789 - Copacabana",
      telefone: "(21) 3456-7890",
      horario: "Seg-Sáb: 8h-20h | Dom: 9h-18h"
    },
    {
      id: 4,
      estado: "Minas Gerais",
      cidade: "Belo Horizonte",
      endereco: "Rua da Bahia, 321 - Centro",
      telefone: "(31) 4567-8901",
      horario: "Seg-Sáb: 8h-20h | Dom: 9h-18h"
    },
    {
      id: 5,
      estado: "Paraná",
      cidade: "Curitiba",
      endereco: "Rua XV de Novembro, 654 - Centro",
      telefone: "(41) 5678-9012",
      horario: "Seg-Sáb: 8h-20h | Dom: 9h-18h"
    },
    {
      id: 6,
      estado: "Rio Grande do Sul",
      cidade: "Porto Alegre",
      endereco: "Av. Borges de Medeiros, 987 - Centro",
      telefone: "(51) 6789-0123",
      horario: "Seg-Sáb: 8h-20h | Dom: 9h-18h"
    },
    {
      id: 7,
      estado: "Bahia",
      cidade: "Salvador",
      endereco: "Rua Chile, 147 - Centro",
      telefone: "(71) 7890-1234",
      horario: "Seg-Sáb: 8h-20h | Dom: 9h-18h"
    },
    {
      id: 8,
      estado: "Pernambuco",
      cidade: "Recife",
      endereco: "Av. Boa Viagem, 258 - Boa Viagem",
      telefone: "(81) 8901-2345",
      horario: "Seg-Sáb: 8h-20h | Dom: 9h-18h"
    },
  ];

  const estados = [...new Set(unidades.map(u => u.estado))];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Header */}
      <section className="bg-gradient-to-r from-red-500 to-yellow-500 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Nossas Unidades</h1>
          <p className="text-xl text-yellow-100 mb-6">Mega lojas espalhadas pelo Brasil</p>
          <div className="flex flex-col md:flex-row gap-8 justify-center items-center mt-8">
            <div className="text-center">
              <p className="text-5xl font-bold">+100</p>
              <p className="text-yellow-100">Lojas Filiais</p>
            </div>
            <div className="text-center">
              <p className="text-5xl font-bold">14</p>
              <p className="text-yellow-100">Estados do Brasil</p>
            </div>
            <div className="text-center">
              <p className="text-5xl font-bold">+1300</p>
              <p className="text-yellow-100">Pontos de Venda</p>
            </div>
          </div>
        </div>
      </section>

      {/* Unidades por Estado */}
      <section className="py-16 container mx-auto px-4">
        {estados.map((estado) => (
          <div key={estado} className="mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-6 border-b-4 border-red-500 pb-2 inline-block">
              {estado}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
              {unidades
                .filter((u) => u.estado === estado)
                .map((unidade) => (
                  <Card key={unidade.id} className="hover:shadow-xl transition-shadow border-2 border-yellow-200">
                    <CardContent className="p-6">
                      <h3 className="text-xl font-bold text-blue-600 mb-4">
                        {unidade.cidade}
                      </h3>
                      
                      <div className="space-y-3">
                        <div className="flex items-start gap-3">
                          <MapPin className="w-5 h-5 text-red-500 mt-1 flex-shrink-0" />
                          <p className="text-gray-700">{unidade.endereco}</p>
                        </div>
                        
                        <div className="flex items-center gap-3">
                          <Phone className="w-5 h-5 text-red-500 flex-shrink-0" />
                          <p className="text-gray-700">{unidade.telefone}</p>
                        </div>
                        
                        <div className="flex items-start gap-3">
                          <Clock className="w-5 h-5 text-red-500 mt-1 flex-shrink-0" />
                          <p className="text-gray-700">{unidade.horario}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
            </div>
          </div>
        ))}
      </section>

      {/* Mapa Placeholder */}
      <section className="py-16 bg-gradient-to-r from-yellow-50 to-red-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
            Encontre a loja mais próxima
          </h2>
          <div className="bg-gray-200 rounded-lg h-96 flex items-center justify-center">
            <p className="text-gray-600 text-lg">
              🗺️ Mapa interativo em breve
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
