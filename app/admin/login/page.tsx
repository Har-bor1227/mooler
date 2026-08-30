"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import {
  ArrowLeft,
  LoaderCircle,
  LockKeyhole,
} from "lucide-react";

import { loginAdmin } from "./actions";

const initialState = {
  ok: false,
  message: "",
};

function LoginButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="
        flex min-h-[54px] w-full
        items-center justify-center gap-2
        rounded-[18px]
        bg-white
        px-5
        text-sm font-bold
        text-black
        transition-all duration-300
        hover:-translate-y-0.5
        hover:shadow-[0_12px_35px_rgba(255,255,255,0.1)]
        active:scale-[0.985]
        disabled:pointer-events-none
        disabled:opacity-45
      "
    >
      {pending ? (
        <>
          <LoaderCircle
            size={17}
            className="animate-spin"
          />
          در حال ورود...
        </>
      ) : (
        <>
          ورود به پنل
          <ArrowLeft size={16} />
        </>
      )}
    </button>
  );
}

export default function AdminLoginPage() {
  const [state, action] = useActionState(
    loginAdmin,
    initialState,
  );

  return (
    <main
      dir="rtl"
      className="
        relative
        min-h-[100svh]
        overflow-x-hidden
        bg-[#08080a]
        text-white
      "
    >
      {/* Background atmosphere */}
      <div
        aria-hidden
        className="
          pointer-events-none
          absolute
          -right-32
          -top-32
          h-80
          w-80
          rounded-full
          bg-[#c7a56b]/10
          blur-3xl
        "
      />

      <div
        aria-hidden
        className="
          pointer-events-none
          absolute
          -bottom-40
          -left-32
          h-96
          w-96
          rounded-full
          bg-white/[0.025]
          blur-3xl
        "
      />

      {/* Main responsive wrapper */}
      <div
        className="
          relative
          mx-auto
          flex
          min-h-[100svh]
          w-full
          max-w-[520px]
          flex-col
          justify-center
          px-4
          py-6
          sm:px-6
          sm:py-10
        "
      >
        {/* Brand */}
        <div className="mb-6 text-center sm:mb-8">
          <div
            className="
              mx-auto
              flex h-14 w-14
              items-center justify-center
              rounded-full
              border border-white/10
              bg-white/[0.055]
              shadow-[0_12px_45px_rgba(0,0,0,0.15)]
              sm:h-16 sm:w-16
            "
          >
            <span className="text-base font-bold sm:text-lg">
              M
            </span>
          </div>

          <h1 className="mt-4 text-[1.35rem] font-bold tracking-[-0.03em] sm:mt-5 sm:text-2xl">
            پنل مدیریت مولر
          </h1>

          <p className="mx-auto mt-2 max-w-[280px] text-[11px] leading-6 text-white/35 sm:max-w-none sm:text-xs">
            مدیریت نوبت‌ها و اطلاعات آرایشگاه
          </p>
        </div>

        {/* Login card */}
        <section
          className="
            relative
            w-full
            rounded-[1.75rem]
            border border-white/[0.08]
            bg-white/[0.045]
            p-4
            shadow-[0_25px_90px_rgba(0,0,0,0.22)]
            backdrop-blur-2xl
            sm:rounded-[2rem]
            sm:p-7
          "
        >
          {/* Card header */}
          <div
            className="
              flex items-center gap-3
              border-b border-white/[0.07]
              pb-5
              sm:pb-6
            "
          >
            <div
              className="
                flex h-10 w-10 shrink-0
                items-center justify-center
                rounded-[13px]
                bg-white/[0.07]
              "
            >
              <LockKeyhole size={16} />
            </div>

            <div className="min-w-0">
              <span className="block text-[8px] tracking-[0.12em] text-white/25">
                SECURE ACCESS
              </span>

              <h2 className="mt-1 text-base font-bold sm:text-lg">
                ورود مدیر
              </h2>
            </div>
          </div>

          {/* Form */}
          <form
            action={action}
            className="mt-5 space-y-4 sm:mt-6"
          >
            {/* Username */}
            <div>
              <label
                htmlFor="username"
                className="
                  mb-2 block
                  text-[11px] font-medium
                  text-white/48
                "
              >
                نام کاربری
              </label>

              <input
                id="username"
                name="username"
                type="text"
                autoComplete="username"
                autoCapitalize="none"
                spellCheck={false}
                className="
                  block
                  h-[54px]
                  w-full
                  rounded-[1rem]
                  border border-white/[0.09]
                  bg-black/[0.18]
                  px-4
                  text-[16px]
                  text-white
                  outline-none
                  transition-all duration-200
                  placeholder:text-white/15
                  focus:border-white/25
                  focus:bg-white/[0.055]
                  focus:shadow-[0_0_0_4px_rgba(255,255,255,0.035)]
                "
                placeholder="نام کاربری"
              />
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="
                  mb-2 block
                  text-[11px] font-medium
                  text-white/48
                "
              >
                رمز عبور
              </label>

              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                className="
                  block
                  h-[54px]
                  w-full
                  rounded-[1rem]
                  border border-white/[0.09]
                  bg-black/[0.18]
                  px-4
                  text-[16px]
                  text-white
                  outline-none
                  transition-all duration-200
                  placeholder:text-white/15
                  focus:border-white/25
                  focus:bg-white/[0.055]
                  focus:shadow-[0_0_0_4px_rgba(255,255,255,0.035)]
                "
                placeholder="رمز عبور"
              />
            </div>

            {/* Error */}
            {state.message && (
              <div
                role="alert"
                className="
                  rounded-[1rem]
                  border border-red-400/15
                  bg-red-500/[0.09]
                  px-4 py-3
                  text-[11px]
                  leading-6
                  text-red-200
                "
              >
                {state.message}
              </div>
            )}

            {/* Submit */}
            <div className="pt-1">
              <LoginButton />
            </div>
          </form>
        </section>

        {/* Footer */}
        <div className="mt-5 text-center sm:mt-6">
          <p className="text-[8px] tracking-[0.18em] text-white/18 sm:text-[9px]">
            MOLR ADMIN · PRIVATE AREA
          </p>
        </div>
      </div>
    </main>
  );
}