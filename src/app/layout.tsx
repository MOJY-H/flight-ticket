import "./globals.css";
import localfont from 'next/font/local';

const myFont = localfont({
  src: '../assest/fonts/Vazirmatn-Medium.ttf'
});

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={`${myFont.className} h-full antialiased`}
    >
      <body className={`${myFont.className}`}>
        <section className=" flex mx-auto justify-between w-[90%] py-2.5 max-sm:hidden">
          <div className='flex'>  
            <h1 className='font-bold text-[var(--fs-body)] self-center'> پرواز من </h1>
          </div>
          <div className="flex gap-4">
            <button className="cursor-pointer"> پرواز ها </button>
            <button className="cursor-pointer"> سفر های من </button>
            <button className='cursor-pointer border border-[var(--color-line)] p-[var(--space-2)] rounded-[var(--radius-22px)]'> ورود / ثبت نام </button>
          </div>
        </section>
        {children}
      </body>
    </html>
  );
}
