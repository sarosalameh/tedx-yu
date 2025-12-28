import Container from "@/components/site/Container";
import SectionTitle from "@/components/ui/SectionTitle";

export default function HomePage() {
  return (
    <Container className="py-10">
      <section className="rounded-2xl border p-8">
        <h1 className="text-3xl font-bold">TEDxYamamahUniversity</h1>
        <p className="mt-3 text-neutral-600">
          TODO: Hero text + date/time + Luma CTA
        </p>
      </section>

      <section className="mt-10">
        <SectionTitle title="عن الفعالية" subtitle="TODO: short about teaser" />
        <div className="rounded-2xl border p-6 text-neutral-600">TODO</div>
      </section>

      <section className="mt-10">
        <SectionTitle title="المتحدثين" subtitle="TODO: speakers preview" />
        <div className="rounded-2xl border p-6 text-neutral-600">TODO</div>
      </section>

      <section className="mt-10">
        <SectionTitle title="البرنامج" subtitle="TODO: program preview" />
        <div className="rounded-2xl border p-6 text-neutral-600">TODO</div>
      </section>

      <section className="mt-10">
        <SectionTitle title="الرعاة" subtitle="TODO: sponsors preview" />
        <div className="rounded-2xl border p-6 text-neutral-600">TODO</div>
      </section>

      <section className="mt-10">
        <SectionTitle title="الموقع" subtitle="Venue widget (map/address/parking)" />
        <div className="rounded-2xl border p-6 text-neutral-600">
          TODO: Embed Google Maps / location widget here
        </div>
      </section>
    </Container>
  );
}
