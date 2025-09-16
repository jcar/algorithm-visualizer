import { Syllabus, Category, Algorithm } from '@/types/syllabus';
import syllabusData from '@/data/syllabus.json';

export const syllabus: Syllabus = syllabusData as Syllabus;

export function getCategories(): Category[] {
  return syllabus.categories;
}

export function getCategoryById(categoryId: string): Category | undefined {
  return syllabus.categories.find(cat => cat.id === categoryId);
}

export function getAlgorithmById(algorithmId: string): { algorithm: Algorithm; category: Category } | undefined {
  for (const category of syllabus.categories) {
    const algorithm = category.algorithms.find(algo => algo.id === algorithmId);
    if (algorithm) {
      return { algorithm, category };
    }
  }
  return undefined;
}

export function searchAlgorithms(query: string): Array<{ algorithm: Algorithm; category: Category }> {
  const results: Array<{ algorithm: Algorithm; category: Category }> = [];
  const lowerQuery = query.toLowerCase();
  
  for (const category of syllabus.categories) {
    for (const algorithm of category.algorithms) {
      if (
        algorithm.name.toLowerCase().includes(lowerQuery) ||
        algorithm.description.toLowerCase().includes(lowerQuery) ||
        algorithm.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
      ) {
        results.push({ algorithm, category });
      }
    }
  }
  
  return results;
}

export function getAlgorithmsByCategory(categoryId: string): Algorithm[] {
  const category = getCategoryById(categoryId);
  return category ? category.algorithms : [];
}