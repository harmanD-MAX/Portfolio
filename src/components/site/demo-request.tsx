"use client";

import { useState } from "react";
import { Mail, Send } from "lucide-react";
import { Banner } from "@astryxdesign/core/Banner";
import { Button } from "@astryxdesign/core/Button";
import { Icon } from "@astryxdesign/core/Icon";
import { IconButton } from "@astryxdesign/core/IconButton";
import { HStack, VStack } from "@astryxdesign/core/Layout";
import { StackItem } from "@astryxdesign/core/Stack";
import { TextInput } from "@astryxdesign/core/TextInput";
import { profile } from "@/lib/site-data";

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Expands into a compact email form that opens a pre-filled demo request
 * in the visitor's mail client.
 */
export function DemoRequest({ project }: { project: string }) {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const value = email.trim();
    if (!emailRe.test(value)) {
      setError("Enter a valid email address");
      return;
    }
    setError("");
    const subject = encodeURIComponent(`${project} demo request`);
    const body = encodeURIComponent(
      `Hi Harman,\n\nI'd like to set up a demo of ${project}.\nYou can reach me at: ${value}\n`,
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  if (!open) {
    return (
      <Button
        label="Book a demo"
        variant="secondary"
        size="sm"
        icon={<Icon icon={Mail} />}
        onClick={() => setOpen(true)}
      />
    );
  }

  if (sent) {
    return (
      <Banner
        status="success"
        title="Mail draft prepared"
        description={`Your mail client should open with a ${project} demo request`}
      />
    );
  }

  return (
    <form onSubmit={submit} noValidate>
      <VStack gap={2} maxWidth={440} width="100%">
        <HStack gap={2} vAlign="end">
          <StackItem size="fill">
            <TextInput
              type="email"
              size="sm"
              label={`Email for ${project} demo`}
              placeholder="you@company.com"
              inputMode="email"
              autoComplete="email"
              hasAutoFocus
              value={email}
              onChange={(val) => {
                setEmail(val);
                if (error) setError("");
              }}
              status={error ? { type: "error", message: error } : undefined}
              width="100%"
            />
          </StackItem>
          <Button
            type="submit"
            label="Send"
            variant="primary"
            size="sm"
            icon={<Icon icon={Send} />}
          />
          <IconButton
            label="Cancel demo request"
            icon={<Icon icon="close" />}
            variant="ghost"
            size="sm"
            onClick={() => {
              setOpen(false);
              setError("");
            }}
          />
        </HStack>
      </VStack>
    </form>
  );
}
