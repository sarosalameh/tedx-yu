import Container from "@/components/site/Container";

export default async function SpeakerDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return (
    <Container className="py-10">
      <h1 className="text-3xl font-bold">Speaker: {slug}</h1>
      <div className="mt-6 rounded-2xl border p-6 text-neutral-600">
        TODO: Speaker details page
      </div>
    </Container>
  );
}
