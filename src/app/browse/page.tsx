import Navigation from '@/components/Navigation';
import Link from 'next/link';
import { getCategories } from '@/lib/syllabus';
import { Zap, CheckCircle } from 'lucide-react';

export default function BrowsePage() {
  const categories = getCategories();
  const allAlgorithms = categories.flatMap(category => 
    category.algorithms.map(algorithm => ({ algorithm, category }))
  );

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
          <nav className="flex" aria-label="Breadcrumb">
            <ol className="flex items-center space-x-4">
              <li>
                <Link href="/" className="text-gray-500 hover:text-gray-700">
                  Home
                </Link>
              </li>
              <li className="flex items-center">
                <span className="mx-2 text-gray-500">/</span>
                <span className="text-gray-900 font-medium">Browse All</span>
              </li>
            </ol>
          </nav>
          
          <div className="mt-4">
            <h1 className="text-3xl font-bold text-gray-900">All Algorithms</h1>
            <p className="mt-2 text-lg text-gray-600">
              Browse through our complete collection of {allAlgorithms.length} algorithms
            </p>
          </div>
        </div>

        {/* Categories */}
        {categories.map((category) => (
          <div key={category.id} className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">{category.title}</h2>
              <Link
                href={`/category/${category.id}`}
                className="text-blue-600 hover:text-blue-700 text-sm font-medium"
              >
                View Category →
              </Link>
            </div>
            
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {category.algorithms.map((algorithm) => (
                <Link
                  key={algorithm.id}
                  href={`/algorithm/${algorithm.id}`}
                  className="group bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-200 border border-gray-200 hover:border-blue-300 overflow-hidden"
                >
                  <div className="p-4">
                    <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors mb-2">
                      {algorithm.name}
                    </h3>
                    <p className="text-sm text-gray-600 line-clamp-2 mb-3">
                      {algorithm.description}
                    </p>

                    {/* Properties */}
                    <div className="flex flex-wrap gap-1 mb-3">
                      {algorithm.properties.stable && (
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-700">
                          <CheckCircle className="w-3 h-3 mr-1" />
                          Stable
                        </span>
                      )}
                      {algorithm.properties.in_place && (
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-700">
                          <Zap className="w-3 h-3 mr-1" />
                          In-place
                        </span>
                      )}
                      {algorithm.properties.deterministic && (
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-700">
                          Deterministic
                        </span>
                      )}
                    </div>

                    {/* Complexity */}
                    <div className="space-y-1">
                      {algorithm.complexity.average && (
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-gray-500">Average:</span>
                          <span className={`px-1.5 py-0.5 rounded text-xs font-medium ${getComplexityColor(algorithm.complexity.average)}`}>
                            {algorithm.complexity.average}
                          </span>
                        </div>
                      )}
                      {algorithm.complexity.space && (
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-gray-500">Space:</span>
                          <span className={`px-1.5 py-0.5 rounded text-xs font-medium ${getComplexityColor(algorithm.complexity.space)}`}>
                            {algorithm.complexity.space}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}