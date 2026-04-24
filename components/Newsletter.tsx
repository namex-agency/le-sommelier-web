export default function Newsletter() {
  return (
    <section className="bg-[#f6f0ea] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-[980px] bg-white px-6 py-12 shadow-[0_24px_70px_rgba(55,38,25,0.10)] sm:px-12 sm:py-16 lg:px-28 lg:py-20">
        <div className="mx-auto max-w-[760px]">
          <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.35em] text-[#8b0018]">
            Le cercle privé
          </p>

          <h2 className="font-serif text-[32px] font-normal tracking-[-0.03em] text-[#111111] sm:text-[42px]">
            Restez proche du Sommelier.
          </h2>

          <p className="mt-5 max-w-[680px] text-[15px] leading-8 text-black/70 sm:text-[17px]">
            Recevez nos arrivages, suggestions du sommelier, offres privées et
            idées cadeaux pour vos moments d’exception à Yaoundé.
          </p>

          <form className="mt-10 grid gap-6 lg:grid-cols-[1fr_220px] lg:items-end">
            <label className="block">
              <span className="mb-4 block text-[14px] text-[#111111]">
                Votre adresse email...
              </span>

              <div className="flex items-center border-b border-black/25 pb-4 transition focus-within:border-[#8b0018]">
                <span className="mr-5 text-[24px] text-[#8b0018]">✉</span>

                <input
                  type="email"
                  placeholder="Votre adresse email..."
                  className="w-full bg-transparent text-[16px] text-[#111111] outline-none placeholder:text-black/35"
                />
              </div>
            </label>

            <button
              type="submit"
              className="h-[58px] bg-[#d00019] px-8 text-[13px] font-semibold uppercase tracking-[0.16em] text-white transition duration-300 hover:bg-[#8b0018]"
            >
              S’inscrire
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}