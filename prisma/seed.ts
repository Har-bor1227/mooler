import "dotenv/config";

import { PrismaClient } from "../generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL is not defined");
}

const adapter = new PrismaPg({
  connectionString,
});

const prisma = new PrismaClient({
  adapter,
});
async function main() {
  await prisma.bookingSettings.upsert({
    where: {
      id: 1,
    },
    update: {},
    create: {
      id: 1,
      salonName: "مولر",
      bookingWindowDays: 7,
      appointmentDurationMinutes: 30,
      defaultPriceTomans: 0,
    },
  });

  const workingDays = [
    {
      weekday: "SATURDAY" as const,
      enabled: true,
      startTime: "09:00",
      endTime: "20:00",
    },
    {
      weekday: "SUNDAY" as const,
      enabled: true,
      startTime: "09:00",
      endTime: "20:00",
    },
    {
      weekday: "MONDAY" as const,
      enabled: true,
      startTime: "09:00",
      endTime: "20:00",
    },
    {
      weekday: "TUESDAY" as const,
      enabled: true,
      startTime: "09:00",
      endTime: "20:00",
    },
    {
      weekday: "WEDNESDAY" as const,
      enabled: true,
      startTime: "09:00",
      endTime: "20:00",
    },
    {
      weekday: "THURSDAY" as const,
      enabled: true,
      startTime: "09:00",
      endTime: "18:00",
    },
    {
      weekday: "FRIDAY" as const,
      enabled: false,
      startTime: "09:00",
      endTime: "18:00",
    },
  ];

  for (const day of workingDays) {
    await prisma.workingDay.upsert({
      where: {
        weekday: day.weekday,
      },
      update: {
        enabled: day.enabled,
        startTime: day.startTime,
        endTime: day.endTime,
      },
      create: day,
    });
  }

  const cardNumber =
    process.env.DEFAULT_PAYMENT_CARD_NUMBER?.trim();

  const cardHolder =
    process.env.DEFAULT_PAYMENT_CARD_HOLDER?.trim();

  const bankName =
    process.env.DEFAULT_PAYMENT_BANK_NAME?.trim();

  if (cardNumber) {
    await prisma.paymentCard.upsert({
      where: {
        id: 1,
      },
      update: {
        cardNumber,
        holderName: cardHolder || null,
        bankName: bankName || null,
        isActive: true,
        displayOrder: 0,
      },
      create: {
        id: 1,
        title: "کارت اصلی مولر",
        cardNumber,
        holderName: cardHolder || null,
        bankName: bankName || null,
        isActive: true,
        displayOrder: 0,
      },
    });
  }

  console.log("Molr database seed completed.");
}

main()
  .catch((error) => {
    console.error("Seed failed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });