import { CourseView } from '@/components/CourseView';

export default async function Curso({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <CourseView slug={slug} />;
}
