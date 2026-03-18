"use client";

import dynamic from "next/dynamic";
import { useState } from "react";

import { Plus } from "lucide-react";

import { RequestsWorkspace } from "@/components/requests/requests-workspace";
import { useTasks } from "@/components/providers/tasks-provider";
import { Button } from "@/components/ui/button";

const RequestFormDialog = dynamic(
  () => import("@/components/requests/request-form-dialog").then((module) => module.RequestFormDialog),
  { ssr: false },
);

export function ClientRequestsWorkspace({ brandIds }: { brandIds: string[] }) {
  const { session, brands, createRequest } = useTasks();
  const [open, setOpen] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <Button className="rounded-2xl bg-slate-950 hover:bg-slate-800" onClick={() => setOpen(true)}>
          <Plus className="size-4" />
          Yeni Talep Oluştur
        </Button>
      </div>
      <RequestsWorkspace mode="client" brandIds={brandIds} />
      {open ? (
        <RequestFormDialog
          open={open}
          onOpenChange={setOpen}
          brands={brands}
          requesterName={session?.name ?? "Müşteri"}
          requesterEmail={session?.email ?? ""}
          brandIds={brandIds}
          onSubmit={createRequest}
        />
      ) : null}
    </div>
  );
}
