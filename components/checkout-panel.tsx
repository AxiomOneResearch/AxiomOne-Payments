import { ArrowRight, Check, Lock, ShoppingBag } from 'lucide-react';

// Decorative replica of the real payment page. Figures are examples, so it is hidden from
// assistive tech. Kept compact so the hero fits a single screen.
export function CheckoutPanel() {
  return (
    <div
      aria-hidden
      className="float-soft relative w-full max-w-[350px] rounded-[22px] border border-white/70 bg-white/90 p-4 shadow-[0_40px_90px_-30px_rgba(0,0,0,0.65)] backdrop-blur-2xl sm:p-5"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-ink font-kicker text-[12px] font-bold text-bronze-light">A</span>
          <div>
            <p className="font-sans text-[14px] font-bold leading-tight tracking-tight">Your merchant</p>
            <p className="text-[11px] leading-tight text-ink/50">Order 20481</p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-ink px-2.5 py-1 font-sans text-[10px] font-semibold text-ivory">
          <Lock className="h-3 w-3" /> Secure
        </span>
      </div>

      <div className="mt-3.5 flex items-center gap-3 rounded-2xl bg-mist p-2.5">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-bronze text-ink">
          <ShoppingBag className="h-5 w-5" strokeWidth={2} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate font-sans text-[13px] font-semibold tracking-tight">Order items</p>
          <p className="text-[11px] text-ink/50">Subtotal</p>
        </div>
        <p className="tnum font-sans text-[13px] font-semibold">$142.00</p>
      </div>

      <div className="tnum mt-3 space-y-1.5 text-[12px]">
        <div className="flex justify-between text-ink/60">
          <span>Shipping</span>
          <span className="font-medium text-ink">$9.95</span>
        </div>
        <div className="flex items-end justify-between border-t border-hairline pt-2.5">
          <span className="font-sans text-[12.5px] font-semibold">Total due</span>
          <span className="font-heading text-[22px] leading-none tracking-tight">$151.95</span>
        </div>
      </div>

      <div className="mt-3.5 space-y-1.5">
        <div className="rounded-xl border border-hairline bg-white px-3 py-2">
          <p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-ink/40">Card number</p>
          <p className="tnum text-[13px] text-ink/35">1234 1234 1234 1234</p>
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          <div className="rounded-xl border border-hairline bg-white px-3 py-2">
            <p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-ink/40">Expiry</p>
            <p className="text-[13px] text-ink/35">MM / YY</p>
          </div>
          <div className="rounded-xl border border-hairline bg-white px-3 py-2">
            <p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-ink/40">CVC</p>
            <p className="text-[13px] text-ink/35">123</p>
          </div>
        </div>
      </div>

      <div className="mt-3.5 flex h-11 items-center justify-between rounded-full bg-ink pl-5 pr-1.5 font-sans text-[13.5px] font-semibold text-ivory">
        Pay $151.95
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-ink">
          <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
        </span>
      </div>

      <div className="absolute -bottom-4 -left-3 hidden items-center gap-2.5 rounded-2xl border border-white/70 bg-white px-3.5 py-2.5 shadow-[0_18px_40px_-16px_rgba(0,0,0,0.5)] sm:-left-12 sm:flex">
        <span className="pulse-ring flex h-7 w-7 items-center justify-center rounded-full bg-ok text-white">
          <Check className="h-3.5 w-3.5" strokeWidth={2.6} />
        </span>
        <div>
          <p className="font-sans text-[12px] font-bold leading-tight tracking-tight">Payment confirmed</p>
          <p className="text-[10.5px] leading-tight text-ink/50">Taking you back to the shop</p>
        </div>
      </div>
    </div>
  );
}
