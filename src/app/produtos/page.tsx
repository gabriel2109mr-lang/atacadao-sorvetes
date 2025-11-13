"use client";

import { useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/custom/navbar";
import { Footer } from "@/components/custom/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ShoppingCart, Search, Filter, X, Plus, Minus } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useCart } from "@/contexts/CartContext";

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  description: string;
  badge: string | null;
  detailedDescription?: string;
  ingredients?: string[];
  nutritionalInfo?: string;
}

export default function ProdutosPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("todos");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { addToCart } = useCart();

  const categories = [
    { id: "todos", name: "Todos" },
    { id: "potes", name: "Potes de Sorvete" },
    { id: "picoles", name: "Picolés" },
    { id: "combos", name: "Combos" },
  ];

  const products: Product[] = [
    {
      id: 1,
      name: "Sorvete de Chocolate 2L",
      category: "potes",
      price: 24.90,
      image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&h=400&fit=crop",
      description: "Cremoso sorvete de chocolate belga",
      badge: "Mais Vendido",
      detailedDescription: "Sorvete cremoso feito com chocolate belga de alta qualidade. Perfeito para toda a família!",
      ingredients: ["Leite integral", "Chocolate belga", "Açúcar", "Creme de leite", "Estabilizantes"],
      nutritionalInfo: "Porção 100g: 180 kcal, Carboidratos 22g, Proteínas 4g, Gorduras 8g"
    },
    {
      id: 2,
      name: "Sorvete de Morango 2L",
      category: "potes",
      price: 23.90,
      image: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=400&h=400&fit=crop",
      description: "Feito com morangos frescos",
      badge: null,
      detailedDescription: "Sorvete delicioso preparado com morangos frescos selecionados. Sabor natural e refrescante.",
      ingredients: ["Leite integral", "Morangos frescos", "Açúcar", "Creme de leite"],
      nutritionalInfo: "Porção 100g: 160 kcal, Carboidratos 20g, Proteínas 3g, Gorduras 7g"
    },
    {
      id: 3,
      name: "Sorvete de Creme 2L",
      category: "potes",
      price: 22.90,
      image: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=400&h=400&fit=crop",
      description: "Clássico sorvete de creme",
      badge: "Lançamento",
      detailedDescription: "O clássico sorvete de creme que todos amam. Textura suave e sabor inconfundível.",
      ingredients: ["Leite integral", "Açúcar", "Creme de leite", "Baunilha", "Estabilizantes"],
      nutritionalInfo: "Porção 100g: 170 kcal, Carboidratos 21g, Proteínas 3g, Gorduras 8g"
    },
    {
      id: 4,
      name: "Sorvete de Baunilha 2L",
      category: "potes",
      price: 22.90,
      image: "https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=400&h=400&fit=crop",
      description: "Baunilha natural premium",
      badge: null,
      detailedDescription: "Sorvete premium feito com baunilha natural de Madagascar. Sabor autêntico e marcante.",
      ingredients: ["Leite integral", "Baunilha natural", "Açúcar", "Creme de leite"],
      nutritionalInfo: "Porção 100g: 165 kcal, Carboidratos 20g, Proteínas 3g, Gorduras 7g"
    },
    {
      id: 5,
      name: "Picolé de Morango",
      category: "picoles",
      price: 3.50,
      image: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=400&h=400&fit=crop",
      description: "Refrescante picolé de morango",
      badge: "Promoção",
      detailedDescription: "Picolé refrescante feito com polpa de morango natural. Ideal para dias quentes!",
      ingredients: ["Polpa de morango", "Água", "Açúcar", "Acidulante"],
      nutritionalInfo: "Porção 60g: 80 kcal, Carboidratos 18g, Proteínas 0g, Gorduras 0g"
    },
    {
      id: 6,
      name: "Picolé de Limão",
      category: "picoles",
      price: 3.50,
      image: "https://images.unsplash.com/photo-1488900128323-21503983a07e?w=400&h=400&fit=crop",
      description: "Azedinho e refrescante",
      badge: null,
      detailedDescription: "Picolé de limão com o equilíbrio perfeito entre doce e azedo. Super refrescante!",
      ingredients: ["Suco de limão", "Água", "Açúcar", "Acidulante"],
      nutritionalInfo: "Porção 60g: 75 kcal, Carboidratos 17g, Proteínas 0g, Gorduras 0g"
    },
    {
      id: 7,
      name: "Picolé de Chocolate",
      category: "picoles",
      price: 4.50,
      image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&h=400&fit=crop",
      description: "Cobertura de chocolate belga",
      badge: null,
      detailedDescription: "Picolé cremoso coberto com chocolate belga de alta qualidade. Uma explosão de sabor!",
      ingredients: ["Leite", "Chocolate belga", "Açúcar", "Creme de leite"],
      nutritionalInfo: "Porção 70g: 120 kcal, Carboidratos 15g, Proteínas 2g, Gorduras 6g"
    },
    {
      id: 8,
      name: "Picolé de Uva",
      category: "picoles",
      price: 3.50,
      image: "https://images.unsplash.com/photo-1464454709131-ffd692591ee5?w=400&h=400&fit=crop",
      description: "Sabor natural de uva",
      badge: null,
      detailedDescription: "Picolé feito com suco natural de uva. Sabor intenso e refrescante.",
      ingredients: ["Suco de uva", "Água", "Açúcar", "Acidulante"],
      nutritionalInfo: "Porção 60g: 85 kcal, Carboidratos 19g, Proteínas 0g, Gorduras 0g"
    },
    {
      id: 9,
      name: "Picolé Creme de Doce de Leite",
      category: "picoles",
      price: 4.50,
      image: "https://k6hrqrxuu8obbfwn.public.blob.vercel-storage.com/temp/ecc695b9-f684-4ba1-a2f5-277ac62f8813.webp",
      description: "Picolé sabor artificial de doce de leite",
      badge: "Novo",
      detailedDescription: "Creme Doce de leite - PESO LÍQ. 50 g. Picolé sabor artificial de doce de leite. Aromatizado artificialmente. Colorido artificialmente.",
      ingredients: ["Leite", "Doce de leite", "Açúcar", "Aromatizante artificial", "Corante artificial"],
      nutritionalInfo: `Informações nutricionais - Porção: 50 g
      
Valores por 100g / 50g / %VD*:
• Valor energético: 189 kcal / 94 kcal / 5%
• Carboidratos: 28g / 14g / 5%
• Açúcares totais: 25g / 13g
• Açúcares adicionados: 20g / 10g / 20%
• Proteínas: 3,6g / 1,8g / 4%
• Gorduras totais: 6,8g / 3,4g / 5%
• Gorduras saturadas: 4,7g / 2,4g / 12%
• Gorduras trans: 0g / 0g / 0%
• Fibras alimentares: 0g / 0g / 0%
• Sódio: 117mg / 58mg / 3%

*Percentual de valores diários fornecidos pela porção.`
    },
    {
      id: 11,
      name: "Combo Família (4 potes)",
      category: "combos",
      price: 89.90,
      image: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=400&h=400&fit=crop",
      description: "4 potes de 2L - sabores variados",
      badge: "Combo",
      detailedDescription: "Combo perfeito para a família! 4 potes de 2L com sabores variados à sua escolha.",
      ingredients: ["Variados conforme sabores escolhidos"],
      nutritionalInfo: "Varia conforme sabores selecionados"
    },
    {
      id: 12,
      name: "Combo Picolés (20 unidades)",
      category: "combos",
      price: 65.00,
      image: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=400&h=400&fit=crop",
      description: "20 picolés sortidos",
      badge: "Combo",
      detailedDescription: "Combo econômico com 20 picolés sortidos. Perfeito para festas e eventos!",
      ingredients: ["Variados conforme sabores incluídos"],
      nutritionalInfo: "Varia conforme sabores incluídos"
    },
    {
      id: 13,
      name: "Sorvete de Flocos 2L",
      category: "potes",
      price: 25.90,
      image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&h=400&fit=crop",
      description: "Com flocos de chocolate",
      badge: null,
      detailedDescription: "Sorvete cremoso com pedaços crocantes de flocos de chocolate. Textura incrível!",
      ingredients: ["Leite integral", "Flocos de chocolate", "Açúcar", "Creme de leite"],
      nutritionalInfo: "Porção 100g: 190 kcal, Carboidratos 23g, Proteínas 4g, Gorduras 9g"
    },
    {
      id: 14,
      name: "Sorvete de Napolitano 2L",
      category: "potes",
      price: 24.90,
      image: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=400&h=400&fit=crop",
      description: "Três sabores em um",
      badge: "Destaque",
      detailedDescription: "Clássico napolitano com chocolate, morango e baunilha. Três sabores deliciosos em um só pote!",
      ingredients: ["Leite integral", "Chocolate", "Morango", "Baunilha", "Açúcar", "Creme de leite"],
      nutritionalInfo: "Porção 100g: 175 kcal, Carboidratos 21g, Proteínas 3g, Gorduras 8g"
    },
  ];

  const filteredProducts = products.filter((product) => {
    const matchesCategory = selectedCategory === "todos" || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setQuantity(1);
    setIsDialogOpen(true);
  };

  const handleAddToCart = () => {
    if (selectedProduct) {
      addToCart({
        id: selectedProduct.id,
        name: selectedProduct.name,
        price: selectedProduct.price,
        image: selectedProduct.image,
        quantity: quantity,
      });
      setIsDialogOpen(false);
      // Feedback visual opcional
      alert(`✅ ${quantity}x ${selectedProduct.name} adicionado ao carrinho!`);
    }
  };

  const incrementQuantity = () => setQuantity(prev => prev + 1);
  const decrementQuantity = () => setQuantity(prev => prev > 1 ? prev - 1 : 1);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Header */}
      <section className="bg-gradient-to-r from-red-500 to-yellow-500 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Nossos Produtos</h1>
          <p className="text-xl text-yellow-100">Mais de 100 variações de sabores deliciosos</p>
        </div>
      </section>

      {/* Filters and Search */}
      <section className="py-8 bg-gray-50 sticky top-16 z-40 shadow-md">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="relative w-full md:w-96">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                type="text"
                placeholder="Buscar produtos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 py-6"
              />
            </div>

            {/* Category Filters */}
            <div className="flex flex-wrap gap-2 justify-center">
              {categories.map((category) => (
                <Button
                  key={category.id}
                  variant={selectedCategory === category.id ? "default" : "outline"}
                  onClick={() => setSelectedCategory(category.id)}
                  className={selectedCategory === category.id 
                    ? "bg-gradient-to-r from-red-500 to-yellow-500" 
                    : ""}
                >
                  {category.name}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-12 container mx-auto px-4">
        <div className="mb-6">
          <p className="text-gray-600">
            Mostrando {filteredProducts.length} produto(s)
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <Card 
              key={product.id} 
              className="overflow-hidden hover:shadow-2xl transition-all duration-300 hover:scale-105 border-2 border-yellow-200 cursor-pointer"
              onClick={() => handleProductClick(product)}
            >
              <div className="relative">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-56 object-contain bg-white"
                />
                {product.badge && (
                  <span className="absolute top-2 right-2 bg-gradient-to-r from-red-500 to-yellow-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                    {product.badge}
                  </span>
                )}
              </div>
              <CardContent className="p-4">
                <h3 className="font-bold text-lg mb-2 text-gray-800">{product.name}</h3>
                <p className="text-sm text-gray-600 mb-3">{product.description}</p>
                <p className="text-2xl font-bold text-red-600 mb-4">
                  R$ {product.price.toFixed(2)}
                </p>
                <Button 
                  className="w-full bg-gradient-to-r from-red-500 to-yellow-500 hover:from-red-600 hover:to-yellow-600"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleProductClick(product);
                  }}
                >
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  Ver Detalhes
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600">Nenhum produto encontrado.</p>
          </div>
        )}
      </section>

      {/* Product Detail Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          {selectedProduct && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold text-gray-800">
                  {selectedProduct.name}
                </DialogTitle>
                <DialogDescription>
                  {selectedProduct.description}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-6">
                {/* Product Image */}
                <div className="relative w-full h-64 rounded-lg overflow-hidden bg-white">
                  <img
                    src={selectedProduct.image}
                    alt={selectedProduct.name}
                    className="w-full h-full object-contain"
                  />
                  {selectedProduct.badge && (
                    <span className="absolute top-2 right-2 bg-gradient-to-r from-red-500 to-yellow-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                      {selectedProduct.badge}
                    </span>
                  )}
                </div>

                {/* Price */}
                <div className="text-center">
                  <p className="text-4xl font-bold text-red-600">
                    R$ {selectedProduct.price.toFixed(2)}
                  </p>
                </div>

                {/* Detailed Description */}
                <div>
                  <h3 className="font-bold text-lg mb-2 text-gray-800">Descrição</h3>
                  <p className="text-gray-600">{selectedProduct.detailedDescription}</p>
                </div>

                {/* Ingredients */}
                {selectedProduct.ingredients && (
                  <div>
                    <h3 className="font-bold text-lg mb-2 text-gray-800">Ingredientes</h3>
                    <ul className="list-disc list-inside text-gray-600 space-y-1">
                      {selectedProduct.ingredients.map((ingredient, index) => (
                        <li key={index}>{ingredient}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Nutritional Info */}
                {selectedProduct.nutritionalInfo && (
                  <div>
                    <h3 className="font-bold text-lg mb-2 text-gray-800">Informações Nutricionais</h3>
                    <p className="text-gray-600 whitespace-pre-line">{selectedProduct.nutritionalInfo}</p>
                  </div>
                )}

                {/* Quantity Selector */}
                <div className="border-t pt-6">
                  <h3 className="font-bold text-lg mb-4 text-gray-800">Quantidade</h3>
                  <div className="flex items-center justify-center gap-4">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={decrementQuantity}
                      className="h-12 w-12 rounded-full border-2 border-red-500 hover:bg-red-50"
                    >
                      <Minus className="h-5 w-5 text-red-500" />
                    </Button>
                    <span className="text-3xl font-bold text-gray-800 w-16 text-center">
                      {quantity}
                    </span>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={incrementQuantity}
                      className="h-12 w-12 rounded-full border-2 border-red-500 hover:bg-red-50"
                    >
                      <Plus className="h-5 w-5 text-red-500" />
                    </Button>
                  </div>
                </div>

                {/* Total Price */}
                <div className="bg-yellow-50 p-4 rounded-lg">
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-semibold text-gray-700">Total:</span>
                    <span className="text-3xl font-bold text-red-600">
                      R$ {(selectedProduct.price * quantity).toFixed(2)}
                    </span>
                  </div>
                </div>

                {/* Add to Cart Button */}
                <Button
                  onClick={handleAddToCart}
                  className="w-full py-6 text-lg bg-gradient-to-r from-red-500 to-yellow-500 hover:from-red-600 hover:to-yellow-600"
                >
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  Adicionar ao Carrinho
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  );
}
