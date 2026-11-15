export default function Home() {
  return (
    <>
      <div className="flex gap-[24px] px-[64px] mt-[24px]">
        <div className="flex ">
          <section
            className={`px-(--space-4)  rounded-[16px]  bg-(--color-surface) w-[372px] h-[286px]`}
          >
            <div>
              <h2 className="font-bold px-[16px] pb-[18px] pt-[16px]">
                فیلتر ها
              </h2>
              <form>
                <div className="flex justify-between pb-[32px]">
                  <label className="px-[16px]" htmlFor="onlyseat">
                    فقط پرواز های دارای صندلی
                  </label>
                  <input
                    type="checkbox"
                    id="onlyseat"
                    name="onlyseat"
                    value="onlyseat"
                  />
                </div>

                <div className="flex justify-between pb-[32px]">
                  <label className="px-[16px]" htmlFor="economy">
                    اکونومی
                  </label>
                  <input
                    type="checkbox"
                    id="economy"
                    name="economy"
                    value="economy"
                  />
                </div>
                <div className="flex justify-between pb-[22px]">
                  <label className="px-[16px]" htmlFor="business">
                    بیزینس
                  </label>
                  <input
                    type="checkbox"
                    id="business"
                    name="business"
                    value="business"
                  />
                </div>
                <div className="px-[16px]">
                  <h4 className="px-[1px] pb-[5px] font-bold"> ساعت حرکت </h4>
                  <div className="flex gap-1">
                    <span className="px-[1px]">صبح</span>
                    <span className="px-[1px]">ظهر</span>
                    <span className="px-[1px]">عصر</span>
                    <span className="px-[1px]">شب</span>
                  </div>
                </div>
              </form>
            </div>
          </section>
        </div>
        <section className="flex flex-col flex-2">
          <div className="flex justify-between w-full">
            <h2 className="px-[24px] pb-[19px] font-bold">3 پرواز یافت شد</h2>
            <div className="w-[136px] h-[44px] rounded-[22px] px-[8px] py-[12px] mb-2 text-[10px] bg-(--color-surface)">
              <select name="modal" id="modal">
                <option value="modal">مرتب سازی : ارزانترین</option>
                <option value="modal">مرتب سازی : گرانترین</option>
                <option value="modal">مرتب سازی : پرفروشترین</option>
              </select>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <section
              className={`flex  h-[86px]  rounded-[16px] bg-(--color-surface) border border-(--color-line)`}
            >
              <div className="px-[16px] w-full justify-between py-[16px] flex ">
                <div className="">
                  <div className="font-bold">ایرلاین</div>
                  <div className="text-(--color-muted)">اکونومی</div>
                </div>

                <div className="">
                  <div className="font-bold">8:30</div>
                  <div className="text-(--color-muted)">تهران</div>
                </div>

                <div className="flex flex-col justify-center self-center">
                  <div className="text-center text-(--color-muted)">
                    1 ساعت و 15 دقیقه
                  </div>
                  <div className={`bg-(--color-line) w-[170px] h-[1px]`}></div>
                </div>

                <div>
                  <div className="font-bold">9:45</div>
                  <div className="text-(--color-muted)">مشهد</div>
                </div>

                <div className="flex place-self-center text-(--color-primary) font-semibold">
                  2,450,000 تومان
                </div>

                <div className="flex align-middle">
                  <button
                    className="w-[112px] h-[48px] bg-(--color-primary) rounded-[12px] text-(--color-surface) px-[8px] py-[12px]"
                    type="button"
                  >
                    انتخاب پرواز
                  </button>
                </div>
              </div>
            </section>
            <section
              className={`flex  h-[86px]  rounded-[16px] bg-(--color-surface) border border-(--color-line)`}
            >
              <div className="px-[16px] w-full justify-between py-[16px] flex ">
                <div className="">
                  <div className="font-bold">ایرلاین</div>
                  <div className="text-(--color-muted)">اکونومی</div>
                </div>

                <div className="">
                  <div className="font-bold">8:30</div>
                  <div className="text-(--color-muted)">تهران</div>
                </div>

                <div className="flex flex-col justify-center self-center">
                  <div className="text-center text-(--color-muted)">
                    1 ساعت و 15 دقیقه
                  </div>
                  <div className={`bg-(--color-line) w-[170px] h-[1px]`}></div>
                </div>

                <div>
                  <div className="font-bold">9:45</div>
                  <div className="text-(--color-muted)">مشهد</div>
                </div>

                <div className="flex place-self-center text-(--color-primary) font-semibold">
                  2,450,000 تومان
                </div>

                <div className="flex align-middle">
                  <button
                    className="w-[112px] h-[48px] bg-(--color-primary) rounded-[12px] text-(--color-surface) px-[8px] py-[12px]"
                    type="button"
                  >
                    انتخاب پرواز
                  </button>
                </div>
              </div>
            </section>{" "}
            <section
              className={`flex  h-[86px]  rounded-[16px] bg-(--color-surface) border border-(--color-line)`}
            >
              <div className="px-[16px] w-full justify-between py-[16px] flex ">
                <div className="">
                  <div className="font-bold">ایرلاین</div>
                  <div className="text-(--color-muted)">اکونومی</div>
                </div>

                <div className="">
                  <div className="font-bold">8:30</div>
                  <div className="text-(--color-muted)">تهران</div>
                </div>

                <div className="flex flex-col justify-center self-center">
                  <div className="text-center text-(--color-muted)">
                    1 ساعت و 15 دقیقه
                  </div>
                  <div className={`bg-(--color-line) w-[170px] h-[1px]`}></div>
                </div>

                <div>
                  <div className="font-bold">9:45</div>
                  <div className="text-(--color-muted)">مشهد</div>
                </div>

                <div className="flex place-self-center text-(--color-primary) font-semibold">
                  2,450,000 تومان
                </div>

                <div className="flex align-middle">
                  <button
                    className="w-[112px] h-[48px] bg-(--color-primary) rounded-[12px] text-(--color-surface) px-[8px] py-[12px]"
                    type="button"
                  >
                    انتخاب پرواز
                  </button>
                </div>
              </div>
            </section>
          </div>
        </section>
      </div>
    </>
  );
}
