import Navigation from '@/components/Navigation';
import Link from 'next/link';
import { getCategoryById } from '@/lib/syllabus';
import { notFound } from 'next/navigation';
import { Zap, CheckCircle } from 'lucide-react';

interface Props {
  params: Promise<{ categoryId: string }>;
}

export default async function CategoryPage({ params }: Props) {
  const resolvedParams = await params;
  const category = getCategoryById(resolvedParams.categoryId);

  if (!category) {
    notFound();
  }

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
                <span className="text-gray-900 font-medium">{category.title}</span>
              </li>
            </ol>
          </nav>
          
          <div className="mt-4">
            <h1 className="text-3xl font-bold text-gray-900">{category.title}</h1>
            <p className="mt-2 text-lg text-gray-600">
              {category.algorithms.length} algorithm{category.algorithms.length !== 1 ? 's' : ''} in this category
            </p>
          </div>
        </div>

        {/* Algorithms Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {category.algorithms.map((algorithm) => (
            <Link
              key={algorithm.id}
              href={`/algorithm/${algorithm.id}`}
              className="group bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-200 border border-gray-200 hover:border-blue-300 overflow-hidden"
            >
              <div className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                      {algorithm.name}
                    </h3>
                    <p className="mt-2 text-sm text-gray-600 line-clamp-2">
                      {algorithm.description}
                    </p>
                  </div>
                </div>

                {/* Properties */}
                <div className="mt-4 flex flex-wrap gap-2">
                  {algorithm.properties.stable && (
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Stable
                    </span>
                  )}
                  {algorithm.properties.in_place && (
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700">
                      <Zap className="w-3 h-3 mr-1" />
                      In-place
                    </span>
                  )}
                  {algorithm.properties.deterministic && (
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-700">
                      Deterministic
                    </span>
                  )}
                </div>

                {/* Complexity */}
                <div className="mt-4 space-y-2">
                  {algorithm.complexity.average && (
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Average:</span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getComplexityColor(algorithm.complexity.average)}`}>
                        {algorithm.complexity.average}
                      </span>
                    </div>
                  )}
                  {algorithm.complexity.worst && (
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Worst:</span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getComplexityColor(algorithm.complexity.worst)}`}>
                        {algorithm.complexity.worst}
                      </span>
                    </div>
                  )}
                  {algorithm.complexity.space && (
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Space:</span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getComplexityColor(algorithm.complexity.space)}`}>
                        {algorithm.complexity.space}
                      </span>
                    </div>
                  )}
                </div>

                {/* Tags */}
                {algorithm.tags.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-1">
                    {algorithm.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-600"
                      >
                        {tag}
                      </span>
                    ))}
                    {algorithm.tags.length > 3 && (
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-600">
                        +{algorithm.tags.length - 3}
                      </span>
                    )}
                  </div>
                )}

                <div className="mt-4 pt-4 border-t border-gray-100">
                  <div className="text-sm text-blue-600 group-hover:text-blue-700 font-medium">
                    View Algorithm →
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}