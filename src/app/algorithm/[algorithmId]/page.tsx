import AlgorithmPageClient from '@/components/AlgorithmPageClient';
import { getAlgorithmById } from '@/lib/syllabus';
import { notFound } from 'next/navigation';

interface Props {
  params: Promise<{ algorithmId: string }>;
}

export default async function AlgorithmPage({ params }: Props) {
  const resolvedParams = await params;
  const result = getAlgorithmById(resolvedParams.algorithmId);

  if (!result) {
    notFound();
  }

  const { algorithm, category } = result;

  return (
    <AlgorithmPageClient
      algorithm={algorithm}
      category={category}
      algorithmId={resolvedParams.algorithmId}
    />
  );
}
