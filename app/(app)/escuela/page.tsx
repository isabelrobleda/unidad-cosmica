import { CourseCard, PageHeader, SectionTitle } from '@/components/Tiles';
import { byKind } from '@/lib/catalog';

export default function Escuela() {
  return (
    <>
      <PageHeader title="Escuela" subtitle="Clases en serie, formaciones y retiros. En vivo, por streaming o presenciales." />
      <section id="series">
        <SectionTitle>Clases en serie</SectionTitle>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{byKind('serie').map((c) => <CourseCard key={c.slug} c={c} />)}</div>
      </section>
      <section id="formaciones">
        <SectionTitle>Formaciones</SectionTitle>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{byKind('formacion').map((c) => <CourseCard key={c.slug} c={c} />)}</div>
      </section>
      <section id="retiros">
        <SectionTitle>Retiros: UnidAmma y viajes iniciáticos</SectionTitle>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{byKind('retiro').map((c) => <CourseCard key={c.slug} c={c} />)}</div>
      </section>
    </>
  );
}
