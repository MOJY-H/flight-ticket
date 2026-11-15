import '@/app/globals.css'

export default function Home() {
  return (
    <>
      <div >

        <section className={`relative bg-(--color-primary)`}>

          <div className='hidden max-sm:flex -mb-8 pt-5 px-4'>
            <h1 className='font-bold text-[var(--color-line)]  '> پرواز من </h1>
          </div>

          <h2 className={`text-[28px] max-sm:text-[20px] text-(--color-surface) pt-8 pb-16 px-10 max-sm:px-4 `}> کجا میخواهید بروید؟ </h2>
          <div className={`flex place-content-center`}>
            <div className={`grid grid-cols-5 max-sm:grid-cols-1 max-sm:-bottom-70 gap-(--space-3) absolute -bottom-16 bg-(--color-surface) w-[90%] rounded-(--radius-lg) p-(--space-4) border-(--space-1) border-(--color-line)`}>
              <section className={`flex flex-col gap-(--space-2)`}>
                <label className='text-[14px] font-semibold' htmlFor="from"> مبدا </label>
                <input className='border-[1px] border-[var(--color-line)] rounded-[var(--radius-sm)] py-[var(--space-2)] px-[var(--space-3)]' type="text" name="from" id="from" placeholder=" تهران (THR) "/>
              </section>
              <section className="flex flex-col gap-[var(--space-2)]">
                <label className='text-[14px] font-semibold' htmlFor="to"> مقصد </label>
                <input className='border-[1px] border-[var(--color-line)] rounded-[var(--radius-sm)] py-[var(--space-2)] px-[var(--space-3)]' type="text" name="to" id="to" placeholder=" مشهد (MHD) "/>
              </section>
              <div className={`hidden max-sm:grid max-sm:grid-cols-2 max-sm:gap-(--space-2)`}>
                <section className="flex flex-col gap-[var(--space-2)]">
                  <label className='text-[14px] font-semibold' htmlFor="date"> تاریخ رفت </label>
                  <input className='border-[1px] border-[var(--color-line)] rounded-[var(--radius-sm)] py-[var(--space-2)] px-[var(--space-3)]' type="text" name="date" id="date" placeholder=" ۱۴۰۵/۸/۲۴ "/>
                </section>
                <section className="flex flex-col gap-[var(--space-2)]">
                  <label className='text-[14px] font-semibold' htmlFor="travelers"> مسافران </label>
                  <input className='border-[1px] border-[var(--color-line)] rounded-[var(--radius-sm)] py-[var(--space-2)] px-[var(--space-3)]' type="text" name="travelers" id="travelers" placeholder=" ۲ بزرگسال "/>
                </section>
              </div>
              <section className="flex max-sm:hidden flex-col gap-[var(--space-2)]">
                <label className='text-[14px] font-semibold' htmlFor="date"> تاریخ رفت </label>
                <input className='border-[1px] border-[var(--color-line)] rounded-[var(--radius-sm)] py-[var(--space-2)] px-[var(--space-3)]' type="text" name="date" id="date" placeholder=" ۱۴۰۵/۸/۲۴ "/>
              </section>
              <section className="flex max-sm:hidden flex-col gap-[var(--space-2)]">
                <label className='text-[14px] font-semibold' htmlFor="travelers"> مسافران </label>
                <input className='border-[1px] border-[var(--color-line)] rounded-[var(--radius-sm)] py-[var(--space-2)] px-[var(--space-3)]' type="text" name="travelers" id="travelers" placeholder=" ۲ بزرگسال "/>
              </section>
              <section className="flex flex-col justify-end">
                <button className="place-items-end bg-[var(--color-primary)] text-[var(--color-surface)] py-2 rounded-[var(--radius-sm)]" type="button"> جستجو </button>  
              </section>
            </div>
          </div>

        </section>

      </div>
    </>
  );
}
