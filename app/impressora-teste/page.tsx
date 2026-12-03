const title = "Impressora 3D em ação";

export const metadata = { title };

export default function ImpressoraTeste() {
  return (
    <main className="inner">
      <header className="inner-heading">
        <h1>{title}</h1>
      </header>
      <iframe
        className="printer-frame"
        src="/impressora-3d.html"
        title="Impressora 3D imprimindo o logo TEX"
        style={{ display: "block", width: "100%", height: 480, border: 0, borderRadius: 16 }}
        loading="lazy"
      />
    </main>
  );
}
