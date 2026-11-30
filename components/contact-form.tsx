"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (name.trim().length < 2 || message.trim().length < 10) {
      toast.error("Add your name and a message of at least 10 characters");
      return;
    }

    const subject = encodeURIComponent(`GadgetGo enquiry from ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`,
    );
    window.location.href = `mailto:support@gadgetgo.dev?subject=${subject}&body=${body}`;
  }

  return (
    <form className="mt-4 space-y-4" onSubmit={handleSubmit}>
      <div className="space-y-1.5">
        <Label
          htmlFor="contact-name"
          className="font-mono text-[10px] uppercase tracking-[0.12em] text-steel"
        >
          Name
        </Label>
        <Input
          id="contact-name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Your name"
          className="h-10"
          required
        />
      </div>
      <div className="space-y-1.5">
        <Label
          htmlFor="contact-email"
          className="font-mono text-[10px] uppercase tracking-[0.12em] text-steel"
        >
          Email
        </Label>
        <Input
          id="contact-email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@example.com"
          className="h-10"
          required
        />
      </div>
      <div className="space-y-1.5">
        <Label
          htmlFor="contact-message"
          className="font-mono text-[10px] uppercase tracking-[0.12em] text-steel"
        >
          Message
        </Label>
        <Textarea
          id="contact-message"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          rows={5}
          placeholder="How can we help?"
          required
        />
      </div>
      <Button
        type="submit"
        size="lg"
        className="h-10 w-full font-mono text-[11px] uppercase tracking-[0.1em]"
      >
        Send message
      </Button>
    </form>
  );
}
