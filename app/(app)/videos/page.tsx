import { CourseCard, PageHeader } from '@/components/Tiles';
import { byKind } from '@/lib/catalog';

export default function Videos() {
  return (
    <>
      <PageHeader title="Videos" subtitle="Meditaciones, respiraciones y prácticas cortas para cada día." />
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {byKind('video').map((c) => <CourseCard key={c.slug} c={c} />)}
      </div>
    </>
  );
}
