'use client';

import { Code, Palette, Zap, Globe, Mail, RotateCcw } from 'lucide-react';

const ingredients = [
  {
    name: 'Next.js',
    description: 'React Framework',
    icon: <Code className="w-6 h-6" />,
    color: 'from-blue-500 to-blue-600',
  },
  {
    name: 'Tailwind CSS',
    description: 'CSS Framework',
    icon: <Palette className="w-6 h-6" />,
    color: 'from-cyan-500 to-cyan-600',
  },
  {
    name: 'TypeScript',
    description: 'JavaScript with syntax for types',
    icon: <Zap className="w-6 h-6" />,
    color: 'from-blue-600 to-indigo-600',
  },
  {
    name: 'Vercel',
    description: 'Platform to deploy',
    icon: <Globe className="w-6 h-6" />,
    color: 'from-gray-800 to-gray-900',
  },
  {
    name: 'Formspree',
    description: 'Contact form backend',
    icon: <Mail className="w-6 h-6" />,
    color: 'from-green-500 to-green-600',
  },
  {
    name: 'Embla Carousel',
    description: 'Carousel layout library',
    icon: <RotateCcw className="w-6 h-6" />,
    color: 'from-purple-500 to-purple-600',
  },
];

export default function IngredientsSection() {
  return (
    <section id="ingredients" className="py-20 scroll-mt-24 bg-gradient-to-br from-green-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6">技术栈</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            我们使用最现代的技术栈来构建高质量的应用程序
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {ingredients.map((ingredient) => (
            <div
              key={ingredient.name}
              className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div
                className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${ingredient.color} flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300`}
              >
                {ingredient.icon}
              </div>

              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <h3 className="text-2xl font-bold text-gray-900">{ingredient.name}</h3>
                </div>
                <p className="text-gray-600 text-lg">{ingredient.description}</p>
              </div>

              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-lg text-gray-600">每个工具都经过精心挑选，确保最佳的开发体验和性能</p>
        </div>
      </div>
    </section>
  );
}

