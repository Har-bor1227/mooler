import { Container } from "@/components/shared/container";
import { GlassCard } from "@/components/shared/glass-card";
import { MolrButton } from "@/components/shared/molr-button";

export default function DesignSystemPage() {
  return (
    <main className="min-h-screen py-8 sm:py-12">
      <Container>
        <div className="space-y-8">
          <header className="space-y-4">
            <span className="molr-eyebrow text-muted-foreground">
              MOLR DESIGN SYSTEM
            </span>

            <h1 className="molr-heading">
              پایه بصری مولر
            </h1>

            <p className="molr-body max-w-2xl text-muted-foreground">
              این صفحه فقط برای تست سیستم طراحی، تایپوگرافی، Glass UI،
              فاصله‌ها و رفتار موبایل ساخته شده است.
            </p>
          </header>

          <section className="grid gap-4 md:grid-cols-3">
            <GlassCard className="p-6">
              <div className="space-y-3">
                <div className="h-10 w-10 rounded-2xl bg-primary" />

                <h2 className="text-lg font-bold">
                  Luxury Minimal
                </h2>

                <p className="text-sm leading-7 text-muted-foreground">
                  پایه بصری مینیمال و لوکس برای برند مولر.
                </p>
              </div>
            </GlassCard>

            <GlassCard className="p-6">
              <div className="space-y-3">
                <div className="h-10 w-10 rounded-2xl bg-accent" />

                <h2 className="text-lg font-bold">
                  Gold Accent
                </h2>

                <p className="text-sm leading-7 text-muted-foreground">
                  رنگ Accent صرفاً برای نقاط مهم و CTAها استفاده می‌شود.
                </p>
              </div>
            </GlassCard>

            <GlassCard dark className="p-6 text-white">
              <div className="space-y-3">
                <div className="h-10 w-10 rounded-2xl bg-white" />

                <h2 className="text-lg font-bold">
                  Dark Glass
                </h2>

                <p className="text-sm leading-7 text-white/65">
                  برای Hero و بخش‌های تصویری استفاده خواهد شد.
                </p>
              </div>
            </GlassCard>
          </section>

          <GlassCard strong className="overflow-hidden p-6 sm:p-8">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <span className="text-xs font-semibold text-muted-foreground">
                  NEXT STEP
                </span>

                <h2 className="mt-2 text-2xl font-bold">
                  آماده ساخت تجربه رزرو
                </h2>

                <p className="mt-2 text-sm leading-7 text-muted-foreground">
                  CTA اصلی سایت از همین سیستم استفاده خواهد کرد.
                </p>
              </div>

              <MolrButton href="/reserve">
                رزرو نوبت
              </MolrButton>
            </div>
          </GlassCard>
        </div>
      </Container>
    </main>
  );
}