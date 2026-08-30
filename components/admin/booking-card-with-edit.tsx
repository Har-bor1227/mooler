"use client";

import {
  useState,
} from "react";

import {
  BookingCard,
} from "@/components/admin/booking-card";

import {
  BookingEditForm,
} from "@/components/admin/booking-edit-form";

type Props = {
  id: number;
  date: string;
  firstName: string;
  lastName: string;
  phone: string;
  startTime: string;
  endTime: string;
  priceTomans: number;
  status:
    | "PENDING_PAYMENT"
    | "PAYMENT_REVIEW"
    | "CONFIRMED"
    | "REJECTED"
    | "CANCELLED"
    | "COMPLETED";
  trackingCode?: string | null;
  paymentStatus?: string | null;
  notes?: string | null;
};

export function BookingCardWithEdit(
  props: Props,
) {
  const [
    editing,
    setEditing,
  ] = useState(false);

  return (
    <>
      <BookingCard
        {...props}
        dateLabel={props.date}
        onEdit={() =>
          setEditing(true)
        }
      />

      {editing && (
        <BookingEditForm
          id={props.id}
          date={props.date}
          startTime={
            props.startTime
          }
          firstName={
            props.firstName
          }
          lastName={
            props.lastName
          }
          phone={
            props.phone
          }
          status={
            props.status
          }
          notes={
            props.notes ?? null
          }
          onClose={() =>
            setEditing(false)
          }
        />
      )}
    </>
  );
}