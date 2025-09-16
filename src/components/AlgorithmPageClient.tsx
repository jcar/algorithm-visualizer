'use client';

import Navigation from '@/components/Navigation';
import AlgorithmVisualizer from '@/components/AlgorithmVisualizer';
import Link from 'next/link';
import { Algorithm, Category } from '@/types/syllabus';
import { Clock, Zap, CheckCircle, AlertTriangle } from 'lucide-react';

interface AlgorithmPageClientProps {
  algorithm: Algorithm;
  category: Category;
  algorithmId: string;
}

// Generate random array for visualization
function generateRandomArray(size: number = 8, min: number = 1, max: number = 50): number[] {
  return Array.from({ length: size }, () => Math.floor(Math.random() * (max - min + 1)) + min);
}

export default function AlgorithmPageClient({ 
  algorithm, 
  category, 
  algorithmId 
}: AlgorithmPageClientProps) {
  // Generate initial data
  const initialData = generateRandomArray();

  const getComplexityColor = (complexity: string | undefined) => {
    if (!complexity) return 'bg-gray-100 text-gray-600';
    if (complexity.includes('n log n')) return 'bg-green-100 text-green-700';
    if (complexity.includes('n^2')) return 'bg-yellow-100 text-yellow-700';
    if (complexity.includes('n^3')) return 'bg-red-100 text-red-700';
    if (complexity.includes('n')) return 'bg-blue-100 text-blue-700';
    return 'bg-gray-100 text-gray-600';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <nav className="flex mb-4" aria-label="Breadcrumb">
            <ol className="flex items-center space-x-4">
              <li>
                <Link href="/" className="text-gray-500 hover:text-gray-700">
                  Home
                </Link>
              </li>
              <li className="flex items-center">
                <span className="mx-2 text-gray-500">/</span>
                <Link 
                  href={`/category/${category.id}`}
                  className="text-gray-500 hover:text-gray-700"
                >
                  {category.title}
                </Link>
              </li>
              <li className="flex items-center">
                <span className="mx-2 text-gray-500">/</span>
                <span className="text-gray-900 font-medium">{algorithm.name}</span>
              </li>
            </ol>
          </nav>
          
          <h1 className="text-3xl font-bold text-gray-900">{algorithm.name}</h1>
          <p className="mt-2 text-lg text-gray-600">{algorithm.description}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Visualization Area */}
          <div className="lg:col-span-3">
            <AlgorithmVisualizer 
              algorithmId={algorithmId} 
              initialData={initialData}
            />
          </div>

          {/* Learning Panel */}
          <div className="lg:col-span-1 space-y-6">
            {/* Algorithm Properties */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Properties</h3>
              <div className="space-y-2">
                {algorithm.properties.stable && (
                  <div className="flex items-center text-sm">
                    <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                    <span>Stable</span>
                  </div>
                )}
                {algorithm.properties.in_place && (
                  <div className="flex items-center text-sm">
                    <Zap className="h-4 w-4 text-blue-600 mr-2" />
                    <span>In-place</span>
                  </div>
                )}
                {algorithm.properties.deterministic && (
                  <div className="flex items-center text-sm">
                    <Clock className="h-4 w-4 text-purple-600 mr-2" />
                    <span>Deterministic</span>
                  </div>
                )}
                {algorithm.properties.randomized && (
                  <div className="flex items-center text-sm">
                    <AlertTriangle className="h-4 w-4 text-orange-600 mr-2" />
                    <span>Randomized</span>
                  </div>
                )}
              </div>
            </div>

            {/* Complexity Analysis */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Complexity</h3>
              <div className="space-y-3">
                {algorithm.complexity.best && (
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Best Case:</span>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${getComplexityColor(algorithm.complexity.best)}`}>
                      {algorithm.complexity.best}
                    </span>
                  </div>
                )}
                {algorithm.complexity.average && (
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Average:</span>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${getComplexityColor(algorithm.complexity.average)}`}>
                      {algorithm.complexity.average}
                    </span>
                  </div>
                )}
                {algorithm.complexity.worst && (
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Worst Case:</span>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${getComplexityColor(algorithm.complexity.worst)}`}>
                      {algorithm.complexity.worst}
                    </span>
                  </div>
                )}
                {algorithm.complexity.space && (
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Space:</span>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${getComplexityColor(algorithm.complexity.space)}`}>
                      {algorithm.complexity.space}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Edge Cases */}
            {algorithm.edge_cases.length > 0 && (
              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Edge Cases</h3>
                <ul className="space-y-2">
                  {algorithm.edge_cases.map((edgeCase, index) => (
                    <li key={index} className="flex items-start text-sm text-gray-600">
                      <AlertTriangle className="h-4 w-4 text-orange-500 mr-2 mt-0.5 flex-shrink-0" />
                      <span>{edgeCase}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Visualization Hints */}
            {algorithm.visualization_hints.length > 0 && (
              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Key Insights</h3>
                <ul className="space-y-2">
                  {algorithm.visualization_hints.map((hint, index) => (
                    <li key={index} className="flex items-start text-sm text-gray-600">
                      <div className="h-2 w-2 bg-blue-500 rounded-full mr-3 mt-2 flex-shrink-0" />
                      <span>{hint}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Tags */}
            {algorithm.tags.length > 0 && (
              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {algorithm.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-600"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}