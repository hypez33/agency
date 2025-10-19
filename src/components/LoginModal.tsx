"use client";

import { Modal } from "@/components/ui/Modal";
import { useModal } from "@/providers/modal-provider";
import { EmailLoginForm } from "@/components/LoginForm";

export function LoginModal() {
  const { isOpen, close } = useModal();
  const open = isOpen("login");

  return (
    <Modal open={open} onClose={() => close("login")} title="Login für Kund:innen">
      <EmailLoginForm
        onStatusChange={(status) => {
          if (status === "sent") {
            setTimeout(() => close("login"), 1200);
          }
        }}
      />
    </Modal>
  );
}
