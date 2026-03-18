import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

type QueueItem = {
  title: string;
  meta: string;
  status: string;
};

type QueueCardProps = {
  title: string;
  items: QueueItem[];
};

export function QueueCard({ title, items }: QueueCardProps) {
  return (
    <Card className="rounded-[28px] border-slate-200 bg-white shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 p-6">
        <CardTitle className="text-lg font-semibold text-slate-950">{title}</CardTitle>
        <div className="text-xs font-medium tracking-[0.18em] uppercase text-slate-400">
          Canli Akis
        </div>
      </CardHeader>
      <CardContent className="space-y-4 px-6 pb-6">
        {items.length ? (
          items.map((item, index) => (
            <div key={`${item.title}-${index}`} className="space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="font-medium text-slate-950">{item.title}</div>
                  <div className="text-sm text-slate-500">{item.meta}</div>
                </div>
                <Badge variant="secondary" className="rounded-full bg-slate-100 text-slate-700">
                  {item.status}
                </Badge>
              </div>
              {index !== items.length - 1 ? <Separator className="bg-slate-200" /> : null}
            </div>
          ))
        ) : (
          <div className="rounded-[22px] border border-dashed border-slate-200 bg-slate-50 px-4 py-6 text-sm text-slate-500">
            Bu alanda gosterilecek kayit henuz yok.
          </div>
        )}
      </CardContent>
    </Card>
  );
}
