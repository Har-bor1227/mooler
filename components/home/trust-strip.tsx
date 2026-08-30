const items = [
  {
    value: "۰۱",
    label: "رزرو ساده",
  },
  {
    value: "۰۷",
    label: "روز آینده",
  },
  {
    value: "∞",
    label: "تجربه شخصی",
  },
  {
    value: "01",
    label: "استایل",
  },
];

export function TrustStrip() {
  return (
    <section className="border-b border-black/8 bg-[#f4f1eb]">
      <div className="molr-container">
        <div
          className="
            grid grid-cols-2
            divide-x divide-y divide-black/8
            rtl:divide-x-reverse
            sm:grid-cols-4 sm:divide-y-0
          "
        >
          {items.map((item) => (
            <div
              key={item.label}
              className="flex min-h-28 flex-col justify-center px-4 py-5 sm:min-h-32 sm:px-7"
            >
              <span className="text-2xl font-bold tracking-[-0.03em]">
                {item.value}
              </span>

              <span className="mt-1 text-xs text-black/45">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}