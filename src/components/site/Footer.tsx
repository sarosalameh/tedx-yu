import Container from "./Container";

export default function Footer() {
  return (
    <footer className="border-t">
      <Container className="py-10 text-sm text-neutral-600">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} TEDxYamamahUniversity</p>
          <div className="flex flex-wrap gap-3">
            <a className="hover:underline" href="#" target="_blank" rel="noreferrer">
              Instagram
            </a>
            <a className="hover:underline" href="#" target="_blank" rel="noreferrer">
              X
            </a>
            <a className="hover:underline" href="#" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <span className="text-neutral-400">|</span>
            <span>Location: (Home widget)</span>
          </div>
        </div>

        <p className="mt-6 text-xs text-neutral-500">
          This independent TEDx event is operated under license from TED.
        </p>
      </Container>
    </footer>
  );
}
