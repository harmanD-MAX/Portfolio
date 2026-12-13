"use client";

import { useState } from "react";
import { Eye, EyeOff, KeyRound, Lock } from "lucide-react";
import { Banner } from "@astryxdesign/core/Banner";
import { Button } from "@astryxdesign/core/Button";
import { Dialog, DialogHeader } from "@astryxdesign/core/Dialog";
import { Icon } from "@astryxdesign/core/Icon";
import { IconButton } from "@astryxdesign/core/IconButton";
import { HStack, VStack } from "@astryxdesign/core/Layout";
import { StackItem } from "@astryxdesign/core/Stack";
import { Text } from "@astryxdesign/core/Text";
import { TextInput } from "@astryxdesign/core/TextInput";

interface AuthorAuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (token: string) => void;
  actionTitle?: string;
}

export function AuthorAuthModal({
  isOpen,
  onClose,
  onSuccess,
  actionTitle = "Author verification",
}: AuthorAuthModalProps) {
  const [passkey, setPasskey] = useState("");
  const [showPasskey, setShowPasskey] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);

  const handleVerify = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const targetKey = passkey.trim();
    if (!targetKey) {
      setErrorMsg("Enter the access code");
      return;
    }

    setIsVerifying(true);
    setErrorMsg("");

    try {
      const res = await fetch("/api/auth/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ passkey: targetKey }),
      });

      const data = await res.json();

      if (data.success && data.authenticated) {
        if (typeof window !== "undefined") {
          localStorage.setItem("harman_author_key", data.token || targetKey);
          sessionStorage.setItem("harman_author_key", data.token || targetKey);
        }
        onSuccess(data.token || targetKey);
        onClose();
      } else {
        setErrorMsg(data.error || "Incorrect access code");
      }
    } catch {
      setErrorMsg("Unable to reach verification endpoint");
    } finally {
      setIsVerifying(false);
    }
  };

  return (
    <Dialog
      isOpen={isOpen}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      purpose="form"
      width={440}
      padding={5}
    >
      <VStack gap={4}>
        <DialogHeader
          title="Author access"
          subtitle={actionTitle}
          startContent={<Icon icon={Lock} size="md" color="secondary" />}
          onOpenChange={(open) => {
            if (!open) onClose();
          }}
          hasDivider
        />

        <Text type="supporting" color="secondary">
          This journal is maintained by Harman. Enter the author access code to
          continue.
        </Text>

        <form onSubmit={handleVerify}>
          <VStack gap={4}>
            <HStack gap={2} vAlign="end">
              <StackItem size="fill">
                <TextInput
                  type={showPasskey ? "text" : "password"}
                  label="Access code"
                  placeholder="Access code"
                  startIcon={<Icon icon={KeyRound} size="sm" />}
                  hasAutoFocus
                  value={passkey}
                  onChange={(value) => {
                    setPasskey(value);
                    setErrorMsg("");
                  }}
                  width="100%"
                />
              </StackItem>
              <IconButton
                label={showPasskey ? "Hide access code" : "Show access code"}
                icon={<Icon icon={showPasskey ? EyeOff : Eye} />}
                variant="secondary"
                onClick={() => setShowPasskey((v) => !v)}
              />
            </HStack>

            {errorMsg && <Banner status="error" title={errorMsg} />}

            <HStack gap={2} hAlign="end">
              <Button
                label="Cancel"
                variant="secondary"
                onClick={onClose}
              />
              <Button
                type="submit"
                label={isVerifying ? "Verifying" : "Unlock"}
                variant="primary"
                isLoading={isVerifying}
              />
            </HStack>
          </VStack>
        </form>
      </VStack>
    </Dialog>
  );
}
