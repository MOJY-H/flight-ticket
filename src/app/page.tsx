import '@/app/globals.css'
import { BriefcaseIcon, PlaneIcon, ShoppingBasketIcon, User2Icon } from 'lucide-react';
import Image from 'next/image';


export default function Home() {
  return (
    <>
      <div className='flex flex-col gap-75' >

        <section className={`relative bg-(--color-primary) `}>

          <div className={`hidden max-sm:flex -mb-8 pt-5 px-4`}>
            <h1 className={`font-bold text-2xl text-(--color-line)`}> پرواز من </h1>
          </div>

          <h2 className={`text-[28px] max-sm:text-[20px] text-(--color-surface) pt-8 pb-16 px-10 max-sm:px-4 `}> کجا میخواهید بروید؟ </h2>
          <div className={`flex place-content-center`}>
            <div className={`grid grid-cols-5 max-sm:grid-cols-1 max-sm:-bottom-70 gap-(--space-3) absolute -bottom-16 bg-(--color-surface) w-[90%] rounded-(--radius-lg) p-(--space-4) border-(--space-1) border-(--color-line)`}>
              <section className={`flex flex-col gap-(--space-2)`}>
                <label className='text-[14px] font-semibold' htmlFor="from"> مبدا </label>
                <input className={`border border-(--color-line) rounded-(--radius-sm) py-(--space-2) px-(--space-3)`} type="text" name="from" id="from" placeholder=" تهران (THR) "/>
              </section>
              <section className={`flex flex-col gap-[var(--space-2)]`}>
                <label className={`text-[14px] font-semibold`} htmlFor="to"> مقصد </label>
                <input className={`border border-(--color-line) rounded-(--radius-sm) py-(--space-2) px-(r--space-3)]`} type="text" name="to" id="to" placeholder=" مشهد (MHD) "/>
              </section>
              <div className={`hidden max-sm:grid max-sm:grid-cols-2 max-sm:gap-(--space-2)`}>
                <section className={`flex flex-col gap-(--space-2)`}>
                  <label className={`text-[14px] font-semibold`} htmlFor="date"> تاریخ رفت </label>
                  <input className={`border border-(--color-line) rounded-(--radius-sm) py-(--space-2) px-(--space-3)`} type="text" name="date" id="date" placeholder=" ۱۴۰۵/۸/۲۴ "/>
                </section>
                <section className="flex flex-col gap-(--space-2)">
                  <label className='text-[14px] font-semibold' htmlFor="travelers"> مسافران </label>
                  <input className='border border-(--color-line) rounded-(--radius-sm) py-(--space-2) px-(--space-3)' type="text" name="travelers" id="travelers" placeholder=" ۲ بزرگسال "/>
                </section>
              </div>
              <section className={`flex max-sm:hidden flex-col gap-(--space-2)`}>
                <label className={`text-[14px] font-semibold`} htmlFor="date"> تاریخ رفت </label>
                <input className={`border border-(--color-line) rounded-(--radius-sm) py-(--space-2) px-(--space-3)`} type="text" name="date" id="date" placeholder="۱۴۰۵/۸/۲۴ "/>
              </section>
              <section className={`flex max-sm:hidden flex-col gap-[var(--space-2)]`}>
                <label className={`text-[14px] font-semibold' htmlFor="travelers" `}> مسافران </label>
                <input className={`border border-(--color-line) rounded-(--radius-sm) py-(--space-2) px-(--space-3)`} type="text" name="travelers" id="travelers" placeholder=" ۲ بزرگسال "/>
              </section>
              <section className={`flex flex-col justify-end`}>
                <button className={`place-items-end bg-(--color-primary) text-(--color-surface) py-2 rounded-(--radius-sm)`} type="button"> جستجو </button>  
              </section>
            </div>
          </div>

        </section>

        <div className={`hidden max-sm:flex z-99 bg-(--color-bg) fixed bottom-0 w-full justify-evenly border border-(--color-line) p-2`}>
          <section className='flex flex-col'>
            <div className='flex flex-1'> <PlaneIcon width={50} /> </div>
            <div className='flex flex-1 text-sm self-center'> پرواز ها </div>
          </section>  
          <section className='flex flex-col'>
            <div className='flex flex-1 self-center'> <BriefcaseIcon width={50} /> </div>
            <div className='flex flex-1 text-sm self-center'> سفر های من </div>
          </section>
          <section className='flex flex-col'>
            <div className='flex flex-1'> <User2Icon width={50} /> </div>
            <div className='flex flex-1 text-sm self-center'> پروفایل </div>
          </section>
        </div>

        <p className='flex self-center w-[90%]'>لورم ایپسوم، اندوه، آمت کنسکتتور آدیپیسیسینگ الیت. دردها و ضروریات گفته شده، خطای زندگی هستند، و نه، که چیزی جز این را دفع نمی‌کنند، لذت‌ها فاسد می‌شوند و به خاطر چاپلوسی متهم می‌شوند! آن لذتی که از پی می‌آید، کمترین زمان را برای هر کسی رد می‌کند. لذت در رد کردن دلخوری درست جایی است که مخترع هرگز کار نمی‌کند، که خود درد یا کدام گزینه است و. بروز، نرمی، تحمل راحتی، ضروریات، بدن واقعی، اینها از زمان پرواز ما، حقیقت عاقلانه، به راحتی به دست آوردن زمان ما منجر می‌شود و. بنابراین زمان مخترع است! چرا آنها سقوط می‌کنند که کدام معمار؟ برای پر زحمت اما تحقیرآمیز، از متهم کنندگان، تمایز، مگر اینکه اینها که ما از دلخوری آسان لذت می‌بریم فاسد باشند؟</p>
      </div>
    </>
  );
}
