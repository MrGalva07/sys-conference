export default function CartaoBranco({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-2xl bg-white p-5 text-slate-900 shadow-lg sm:p-6">
      {children}
    </div>
  );
}