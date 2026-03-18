import { MessageSquareText } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { type MockComment } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

type CommentsListProps = {
  comments: MockComment[];
};

export function CommentsList({ comments }: CommentsListProps) {
  return (
    <Card className="rounded-[28px] border-slate-200 bg-white shadow-sm">
      <CardHeader className="p-6 pb-2">
        <CardTitle className="flex items-center gap-2 text-lg font-semibold text-slate-950">
          <MessageSquareText className="size-5 text-slate-400" />
          Yorumlar
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 p-6 pt-2">
        {comments.length ? (
          comments.map((comment) => (
            <div key={comment.id} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <div className="flex items-start gap-3">
                <Avatar className="size-10 rounded-xl">
                  <AvatarFallback className="rounded-xl bg-slate-900 text-sm text-white">
                    {comment.authorName
                      .split(" ")
                      .map((part) => part[0])
                      .join("")
                      .slice(0, 2)}
                  </AvatarFallback>
                </Avatar>
                <div className="min-w-0 flex-1 space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-medium text-slate-950">{comment.authorName}</span>
                    <span
                      className={cn(
                        "rounded-full px-2 py-0.5 text-[11px] font-semibold",
                        comment.authorRole === "client"
                          ? "bg-amber-100 text-amber-700"
                          : "bg-slate-200 text-slate-700",
                      )}
                    >
                      {comment.authorRole === "client" ? "Musteri" : "Ajans"}
                    </span>
                    <span className="text-xs text-slate-400">{comment.createdAt}</span>
                  </div>
                  <p className="text-sm leading-6 text-slate-600">{comment.body}</p>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-4 text-sm text-slate-500">
            Henuz yorum eklenmedi.
          </div>
        )}
      </CardContent>
    </Card>
  );
}
