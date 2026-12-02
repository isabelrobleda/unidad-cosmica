import { CourseView } from '@/components/CourseView';

export default async function Leccion({ params }: { params: Promise<{ slug: string; lesson: string }> }) {
  const { slug, lesson } = await params;
  return <CourseView slug={slug} lessonId={lesson} />;
}
