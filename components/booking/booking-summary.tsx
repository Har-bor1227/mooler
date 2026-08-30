type BookingSummaryProps = {
  dateLabel: string;
  time: string;
  priceTomans: number;
};

function formatPrice(value: number) {
  return new Intl.NumberFormat(
    "fa-IR",
  ).format(value);
}

export function BookingSummary({
  dateLabel,
  time,
  priceTomans,
}: BookingSummaryProps) {
  return (
    <div className="rounded-[1.5rem] border border-black/[0.07] bg-[#f8f6f1] p-4">
      <div className="flex items-center justify-between border-b border-black/[0.06] pb-4">
        <span className="text-[10px] text-black/35">
          نوبت انتخاب‌شده
        </span>

        <span className="text-sm font-bold">
          {time}
        </span>
      </div>

      <div className="flex items-center justify-between pt-4">
        <span className="text-[10px] text-black/35">
          تاریخ
        </span>

        <span className="text-sm font-medium">
          {dateLabel}
        </span>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-black/[0.06] pt-4">
        <span className="text-[10px] text-black/35">
          مبلغ
        </span>

        <span className="text-base font-bold">
          {formatPrice(priceTomans)}
          <span className="mr-1 text-[9px] font-normal text-black/35">
            تومان
          </span>
        </span>
      </div>
    </div>
  );
}