"use client";

type BookingStep =
  | "slot"
  | "customer"
  | "payment"
  | "success";

type BookingProgressProps = {
  step: BookingStep;
};

const steps = [
  {
    key: "slot",
    number: "۱",
    label: "زمان",
  },
  {
    key: "customer",
    number: "۲",
    label: "اطلاعات",
  },
  {
    key: "payment",
    number: "۳",
    label: "پرداخت",
  },
];

function getStepIndex(step: BookingStep) {
  if (step === "slot") return 0;
  if (step === "customer") return 1;
  if (step === "payment") return 2;
  return 3;
}

export function BookingProgress({
  step,
}: BookingProgressProps) {
  const currentIndex = getStepIndex(step);

  if (step === "success") {
    return null;
  }

  return (
    <div className="flex items-center">
      {steps.map((item, index) => {
        const active = index === currentIndex;
        const completed =
          index < currentIndex;

        return (
          <div
            key={item.key}
            className="flex flex-1 items-center"
          >
            <div
              className={`
                flex items-center gap-2
                ${active ? "text-black" : "text-black/30"}
              `}
            >
              <span
                className={`
                  flex h-7 w-7 shrink-0
                  items-center justify-center
                  rounded-full
                  text-[10px] font-bold
                  transition-all duration-500
                  ${
                    active || completed
                      ? "bg-black text-white"
                      : "bg-black/[0.06]"
                  }
                `}
              >
                {completed ? "✓" : item.number}
              </span>

              <span
                className={`
                  hidden text-[10px] sm:inline
                  ${
                    active
                      ? "font-bold"
                      : "font-medium"
                  }
                `}
              >
                {item.label}
              </span>
            </div>

            {index !== steps.length - 1 && (
              <div className="mx-2 h-px flex-1 bg-black/[0.08] sm:mx-4">
                <div
                  className={`
                    h-full bg-black
                    transition-[width] duration-700
                    ${
                      completed
                        ? "w-full"
                        : "w-0"
                    }
                  `}
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}