const BenefitCard = ({ benefit }) => {
  const Icon = benefit.icon

  return (
    <article className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-6 transition duration-300 hover:border-cyan-400/40 hover:bg-zinc-900">
      <div className="inline-flex rounded-xl border border-cyan-300/20 bg-cyan-400/10 p-3 text-cyan-300">
        <Icon size={20} />
      </div>
      <h3 className="mt-4 text-xl font-semibold text-white">{benefit.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-zinc-300">{benefit.description}</p>
    </article>
  )
}

export default BenefitCard
