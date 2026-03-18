# lui dijital Operasyon Merkezi

Bu proje, dijital reklam ajanslari icin operasyon, icerik planlama ve musteri onay sureclerini tek panelde toplayan Next.js tabanli bir yonetim uygulamasidir.

## Neler Var

- Admin, ajans ekibi ve musteri rol bazli panel akislari
- Demo login ve cookie tabanli oturum
- Kontrol paneli metrikleri ve son aktivite akisi
- Marka yonetimi: ekleme, duzenleme, arsivleme, detay
- Proje ve gorev listesi ile gorev detay ekrani
- Versiyon, yorum, onay ve revize akislari
- Icerik takvimi: ay, hafta ve liste gorunumu
- Musteri talep modulu
- Supabase repository katmani + fallback mock state

## Teknoloji

- Next.js App Router
- Tailwind CSS
- shadcn/ui + Base UI primitive'leri
- Supabase JS client
- Provider + hooks tabanli local state / optimistic update yapisi

## Calistirma

```bash
npm install
npm run dev
```

Uygulama varsayilan olarak `http://localhost:3000` uzerinden acilir.

## Demo Hesaplar

- Admin: `cihad@lui.works` / `Cihad123!`
- Admin: `kaan@lui.works` / `Kaan123!`
- Ajans: `hilal@lui.works` / `Hilal123!`
- Ajans: `busra@lui.works` / `Busra123!`
- Musteri: `selin@lui.works` / `Selin123!`
- Musteri: `muharrem@lui.works` / `Muharrem123!`
- Musteri: `mustafa@lui.works` / `Mustafa123!`
- Musteri: `kadir@lui.works` / `Kadir123!`
- Musteri: `fatih@lui.works` / `Fatih123!`
- Musteri: `pelin@lui.works` / `Pelin123!`
- Musteri: `yunus@lui.works` / `Yunus123!`
- Musteri: `sertan@lui.works` / `Sertan123!`
- Musteri: `caner@lui.works` / `Caner123!`
- Musteri: `cetin@lui.works` / `Cetin123!`

## Environment Variables

`.env.local` icine su degiskenleri ekleyin:

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

Bu degiskenler yoksa uygulama otomatik olarak mock data ile calismaya devam eder.

## Supabase Kurulumu

Beklenen tablolar:

- `brands`
- `projects`
- `tasks`
- `task_versions`
- `comments`
- `approvals`

Brand tablosunda uygulamanin kullandigi ek alanlar:

- `client_manager_name`
- `client_manager_phone`
- `agency_manager`
- `assigned_team_members` (`text[]`)
- `active_social_platforms` (`text[]`)
- `status`
- `logo_url`

Task tablosunda beklenen ek alanlar:

- `scheduled_date`
- `scheduled_time`
- `platform`
- `brief`
- `caption`
- `optional_file_name`

RLS ve policy baslangici icin [supabase/policies.sql](/Users/ykn/Desktop/ajansdg/supabase/policies.sql) dosyasini kullanabilirsiniz.

## Mimari Notlar

- `src/components/providers/tasks-provider.tsx`
  Uygulamanin merkezi state katmani. UI once optimistic update yapar, sonra repository uzerinden Supabase write dener.
- `src/lib/tasks-repository.ts`
  Read/write operasyonlarini Supabase'e tasir.
- `src/lib/mock-data.ts`
  Demo ve fallback veri modeli.

## Dogrulama

```bash
npm run lint
npx next build --webpack
```
