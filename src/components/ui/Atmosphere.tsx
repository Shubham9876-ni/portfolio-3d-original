export function Atmosphere() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-12%,rgba(167,123,255,0.16),transparent_40%)]" />
      <div className="grid-field absolute inset-0 opacity-60" />

      <div className="absolute -left-[22rem] top-24 size-[42rem] animate-drift rounded-full bg-aura/[0.07] blur-[140px]" />
      <div className="absolute -right-[18rem] top-[28rem] size-[38rem] animate-drift-slow rounded-full bg-azure/[0.06] blur-[130px]" />
      <div className="absolute bottom-[12%] left-1/2 size-[32rem] -translate-x-1/2 rounded-full bg-ember/[0.045] blur-[150px]" />

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,#050408_94%)]" />
      <div className="noise-field absolute inset-0 opacity-[0.035] mix-blend-soft-light" />
    </div>
  )
}
