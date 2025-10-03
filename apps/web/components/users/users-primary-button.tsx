"use client"
import { Button } from "@workspace/ui/components/button";
import { MailPlus, UserPlus } from "lucide-react";
import { UsersActionDialog } from "./users-action-dialog";
import { useState } from "react";
import { UsersInviteDialog } from "./users-invite-dialog";

export function UsersPrimaryButtons() {
  const [openAction, setOpenAction] = useState(false);
  const [openInvite, setOpenInvite] = useState(false);

  return (
    <div className="flex gap-2">
      <Button variant="outline" className="space-x-1" onClick={() => setOpenInvite(true)}>
        <span>Invite User</span> <MailPlus size={18} />
      </Button>
      <Button onClick={() => setOpenAction(true)} className="space-x-1">
        <span>Add User</span> <UserPlus size={18} />
      </Button>
      <UsersActionDialog onOpenChange={setOpenAction} open={openAction} />
      <UsersInviteDialog onOpenChange={setOpenInvite} open={openInvite} />
    </div>
  );
}
