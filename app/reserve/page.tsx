import type { Metadata } from "next";

import { getBookingCards } from "@/app/reserve/actions";
import { ReservePage } from "@/components/booking/reserve-page";
import {
  getAvailableSlots,
  getBookingDays,
} from "@/lib/booking/availability";
import { prisma } from "@/lib/db/prisma";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "رزرو نوبت | مولر",
  description:
    "رزرو آنلاین نوبت آرایشگاه مولر؛ روز و ساعت موردنظرت را انتخاب کنید.",
  alternates: {
    canonical: "/reserve",
  },
};

export default async function ReserveRoute() {
  const [days, cards, settings] = await Promise.all([
    getBookingDays(),
    getBookingCards(),
    prisma.bookingSettings.findUnique({
      where: {
        id: 1,
      },
      select: {
        defaultPriceTomans: true,
        appointmentDurationMinutes: true,
      },
    }),
  ]);

  const firstDate = days[0]?.dateKey;

  const initialSlots = firstDate
    ? await getAvailableSlots(firstDate)
    : [];

  return (
    <ReservePage
      days={days}
      cards={cards}
      initialSlots={initialSlots}
      priceTomans={settings?.defaultPriceTomans ?? 0}
      durationMinutes={
        settings?.appointmentDurationMinutes ?? 30
      }
    />
  );
}