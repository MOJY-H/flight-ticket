import '@/app/globals.css'

export default function Home() {
  return (
    <>
      <div className="">

        <section className=" flex justify-between px-16 py-2.5">
          <div className='flex'>
            <h1 className='font-bold text-[var(--fs-body)] self-center'> پرواز من </h1>
          </div>
          <div className="flex gap-4">
            <button> پرواز ها </button>
            <button> سفر های من </button>
            <button className='border border-[var(--color-line)] p-[var(--space-2)] rounded-[var(--radius-22px)]'> ورود / ثبت نام </button>
          </div>
        </section>

        <section className="relative bg-[var(--color-primary)]">

          <h2 className="text-[28px] text-[var(--color-surface)] pt-8 pb-16 px-10"> کجا میخواهید بروید؟ </h2>
          <div className='flex place-content-center'>
            <div className="grid grid-cols-5 gap-[var(--space-3)] absolute -bottom-10 bg-[var(--color-surface)] w-[90%] rounded-[var(--radius-lg)] p-[var(--space-4)] border-[var(--space-1)] border-[var(--color-line)]">
              <section className="flex flex-col">
                <label htmlFor="from"> مبدا </label>
                <input className='border-[1px] rounded-[var(--radius-sm)] py-[var(--space-2)] px-[var(--space-3)]' type="text" name="from" id="from" placeholder=" تهران (THR) "/>
              </section>
              <section className="flex flex-col">
                <label htmlFor="to"> مقصد </label>
                <input className='border-[1px] rounded-[var(--radius-sm)] py-[var(--space-2)] px-[var(--space-3)]' type="text" name="to" id="to" placeholder=" مشهد (MHD) "/>
              </section>
              <section className="flex flex-col">
                <label htmlFor="date"> تاریخ رفت </label>
                <input className='border-[1px] rounded-[var(--radius-sm)] py-[var(--space-2)] px-[var(--space-3)]' type="text" name="date" id="date" placeholder=" ۱۴۰۵/۸/۲۴ "/>
              </section>
              <section className="flex flex-col">
                <label htmlFor="travelers"> مسافران </label>
                <input className='border-[1px] rounded-[var(--radius-sm)] py-[var(--space-2)] px-[var(--space-3)]' type="text" name="travelers" id="travelers" placeholder=" ۲ بزرگسال "/>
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
