import ArchiveBackground from "@/components/ArchiveBackground/ArchiveBackground";

export default function Home() {
  return (
    <main>
      <section className="relative isolate min-h-svh overflow-hidden">
        <ArchiveBackground />
        <div className="relative z-10">
          {/* move your current hero content here */}
        </div>
      </section>

      {/* the rest of your page stays as it is */}
    </main>
  );
}