import React from 'react';
import { PortfolioData } from '@/types/portfolio';
import { Plus, Trash2 } from 'lucide-react';

interface ProductsFormProps {
  data: Partial<PortfolioData>;
  onUpdate: (data: Partial<PortfolioData>) => void;
}

export default function ProductsForm({ data, onUpdate }: ProductsFormProps) {
  const products = data.products || [];

  const addProduct = () => {
    onUpdate({
      products: [...products, { name: '', description: '', price: '' }],
    });
  };

  const removeProduct = (index: number) => {
    const newProducts = products.filter((_, i) => i !== index);
    onUpdate({ products: newProducts });
  };

  const updateProduct = (index: number, field: string, value: string) => {
    const newProducts = [...products];
    newProducts[index] = { ...newProducts[index], [field]: value };
    onUpdate({ products: newProducts });
  };

  return (
    <div className="bg-[#1a1f2e] rounded-lg p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-white">Products</h2>
        <button
          onClick={addProduct}
          className="flex items-center gap-2 px-4 py-2 bg-teal-600 hover:bg-teal-700 rounded-lg text-white transition-colors"
        >
          <Plus size={18} />
          Add Product
        </button>
      </div>

      {products.length === 0 ? (
        <p className="text-gray-400 text-center py-8">No products added yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {products.map((product, index) => (
            <div key={index} className="p-4 bg-[#0f1419] rounded-lg border border-gray-700 space-y-3">
              <div className="flex justify-between items-start">
                <h3 className="text-white font-medium">Product {index + 1}</h3>
                <button onClick={() => removeProduct(index)} className="p-1 text-red-400 hover:text-red-300">
                  <Trash2 size={18} />
                </button>
              </div>
              <input
                type="text"
                value={product.name}
                onChange={(e) => updateProduct(index, 'name', e.target.value)}
                className="w-full px-4 py-2 bg-[#1a1f2e] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-teal-500"
                placeholder="Product Name"
              />
              <textarea
                value={product.description}
                onChange={(e) => updateProduct(index, 'description', e.target.value)}
                className="w-full px-4 py-2 bg-[#1a1f2e] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-teal-500"
                placeholder="Description"
                rows={3}
              />
              <input
                type="text"
                value={product.price || ''}
                onChange={(e) => updateProduct(index, 'price', e.target.value)}
                className="w-full px-4 py-2 bg-[#1a1f2e] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-teal-500"
                placeholder="Price (e.g., $99.99)"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
