export default function Loading() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-7xl items-center justify-center px-6">
      <div className="flex items-center gap-3 text-sm text-slate-400" role="status" aria-live="polite">
        <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400" />
        Cargando contenido…
      </div>
    </div>
  );
}
