import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with the GadgetGo team about rentals, listings, or account issues.",
};

const CHANNELS = [
  {
    icon: Mail,
    label: "Email",
    value: "support@gadgetgo.dev",
    hint: "Replies within one business day",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+880 1700 000000",
    hint: "Sat–Thu, 10:00–18:00",
  },
  {
    icon: MapPin,
    label: "Office",
    value: "Level 4, 12 Kemal Ataturk Ave, Banani, Dhaka",
    hint: "Visits by appointment",
  },
];

export default function ContactPage() {
  return (
    <div className="container-gg py-16 md:py-20">
      <div className="grid gap-12 lg:grid-cols-[1fr_1fr]">
        <div>
          <p className="overline">Contact</p>
          <h1 className="heading-display mt-3">Talk to a human.</h1>
          <p className="mt-4 max-w-md text-[0.95rem] leading-relaxed text-steel">
            Questions about a booking, a listing that was rejected, or a payment
            that looks wrong — reach us through any of these channels.
          </p>

          <dl className="mt-10 border-t border-border">
            {CHANNELS.map((channel) => (
              <div key={channel.label} className="border-b border-border py-5">
                <dt className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-steel">
                  <channel.icon className="size-3.5" />
                  {channel.label}
                </dt>
                <dd className="mt-1.5 text-[0.95rem] text-ink">{channel.value}</dd>
                <dd className="mt-0.5 text-[0.8rem] text-steel">{channel.hint}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="border border-border bg-card p-6 md:p-8">
          <p className="overline">Send a message</p>
          <form className="mt-4 space-y-4">
            <div className="space-y-1.5">
              <label
                htmlFor="contact-name"
                className="font-mono text-[10px] uppercase tracking-[0.12em] text-steel"
              >
                Name
              </label>
              <input
                id="contact-name"
                className="h-10 w-full border border-input bg-background px-3 text-sm outline-none focus:border-signal"
                placeholder="Your name"
              />
            </div>
            <div className="space-y-1.5">
              <label
                htmlFor="contact-email"
                className="font-mono text-[10px] uppercase tracking-[0.12em] text-steel"
              >
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                className="h-10 w-full border border-input bg-background px-3 text-sm outline-none focus:border-signal"
                placeholder="you@example.com"
              />
            </div>
            <div className="space-y-1.5">
              <label
                htmlFor="contact-message"
                className="font-mono text-[10px] uppercase tracking-[0.12em] text-steel"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={5}
                className="w-full border border-input bg-background px-3 py-2 text-sm outline-none focus:border-signal"
                placeholder="How can we help?"
              />
            </div>
            <button
              type="button"
              className="h-10 w-full bg-primary font-mono text-[11px] uppercase tracking-[0.1em] text-primary-foreground hover:bg-primary/85"
            >
              Send message
            </button>
            <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-steel">
              Form is a visual placeholder — wire it to an endpoint before launch
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
