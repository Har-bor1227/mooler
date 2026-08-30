"use client";

import {
  useState,
} from "react";

import {
  Plus,
} from "lucide-react";

import {
  ManualBookingForm,
} from "@/components/admin/manual-booking-form";

type Slot = {
  date: string;
  startTime: string;
  endTime: string;
  slotKey: string;
};

type Props = {
  date: string;
  defaultPrice: number;
  slots: Slot[];
};

export function BookingsPageActions({
  date,
  defaultPrice,
  slots,
}: Props) {
  const [
    open,
    setOpen,
  ] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() =>
          setOpen(true)
        }
        className="
          flex min-h-11
          items-center
          justify-center
          gap-2
          rounded-full
          bg-black
          px-4
          text-[10px]
          font-bold
          text-white
          transition
          hover:-translate-y-0.5
        "
      >
        <Plus size={14} />
        نوبت دستی
      </button>

      {open && (
        <ManualBookingForm
          defaultDate={date}
          defaultPrice={
            defaultPrice
          }
          slots={slots}
          onClose={() =>
            setOpen(false)
          }
        />
      )}
    </>
  );
}