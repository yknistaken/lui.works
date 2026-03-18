# Dijital Reklam Ajansi Operasyon ve Musteri Onay Platformu

## 1. Urun Amaci

Platformun ilk surumu, ajans ici operasyonlari ve musteri onay sureclerini tek panelde toplar.

Ana hedefler:
- Marka, proje ve icerik uretim sureclerini merkezilestirmek
- WhatsApp tabanli daginik iletisimi kayitli panel akisina tasimak
- Dosya, yorum, revize ve onay gecmisini izlenebilir hale getirmek

## 2. Kullanici Rolleri

### Admin
- Tum markalara, projelere, kullanicilara ve ayarlara erisir
- Rol atar, ekip uyelerini markalara baglar
- Durumlar, bildirimler ve genel sistem ayarlarini yonetir

### Ajans Ekibi
- Atandigi marka ve projelerde is olusturur, gunceller ve yorum yapar
- Dosya yukler, yeni versiyon ekler
- Isi ic onaya gonderir veya musteri onayina cikarir

### Musteri
- Sadece kendi markalari ve ilgili isleri gorur
- Icerikleri onizler
- Yorum yazar, onay verir veya revize ister

## 3. Bilgi Mimarisi

### Ana Alanlar
1. Dashboard
2. Markalar
3. Projeler / Is Kartlari
4. Icerikler ve Versiyonlar
5. Onay ve Yorum Merkezi
6. Bildirimler
7. Kullanici ve Rol Yonetimi
8. Ayarlar

### Navigasyon Yapisi

#### Admin / Ajans
- Dashboard
- Markalar
- Projeler
- Gorevler / Isler
- Bildirimler
- Takvim (faz 2 icin opsiyonel)
- Kullanicilar
- Ayarlar

#### Musteri
- Dashboard
- Markalarim
- Bekleyen Onaylar
- Tum Icerikler
- Bildirimler
- Profil

## 4. Sayfa Yapisi

### Ortak Sayfalar
- `/login`
- `/forgot-password`
- `/notifications`
- `/profile`

### Admin / Ajans Paneli
- `/dashboard`
  - Genel ozet
  - Bekleyen onaylar
  - Revize bekleyen isler
  - Son aktiviteler
- `/brands`
  - Marka listesi
  - Marka olustur
- `/brands/[brandId]`
  - Marka genel bakis
  - Ilgili projeler
  - Bagli ekip uyeleri
  - Marka notlari
- `/projects`
  - Proje listesi
  - Filtreler: marka, durum, sorumlu, tarih
- `/projects/[projectId]`
  - Proje ozeti
  - Is kartlari
  - Aktivite akisi
- `/tasks/[taskId]`
  - Is ozeti
  - Durum bilgisi
  - Yuklenen dosyalar
  - Son versiyon onizleme
  - Yorumlar
  - Onay gecmisi
  - Aksiyonlar: ic onaya gonder, musteri onayina gonder, revizeye al, onaylandi, tamamla
- `/approvals`
  - Tum bekleyen onaylar
- `/users`
  - Kullanici listesi
  - Rol ve marka baglantilari
- `/settings`
  - Durumlar
  - Bildirim tercihleri
  - Organizasyon ayarlari

### Musteri Paneli
- `/client/dashboard`
  - Bekleyen onaylar
  - Son yorumlar
  - Yakinda yayinlanacak isler
- `/client/brands/[brandId]`
  - Markaya ait aktif projeler
- `/client/tasks`
  - Liste gorunumu
- `/client/tasks/[taskId]`
  - Icerik onizleme
  - Versiyon secici
  - Yorum paneli
  - `Onayla` ve `Revize Iste` aksiyonlari

## 5. Temel Moduller

### 5.1 Marka Yonetimi
- Marka karti
- Marka logosu ve kurumsal bilgiler
- Marka sorumlulari
- Marka ile iliskili proje listesi

### 5.2 Proje ve Is Kartlari
- Proje bir konteyner
- Is karti operasyonel birim
- Her is karti tek bir teslim/icerik surecini temsil eder

### 5.3 Dosya ve Icerik Modulu
- Gorsel, video, PDF, metin dokumani yukleme
- Supabase Storage klasorleme
- Dosya metadata kaydi
- Onizleme icin dosya tipi bazli renderer

### 5.4 Onay ve Revize Modulu
- Durum gecisleri
- Onay / red / revize aksiyonlari
- Gerekce zorunlulugu (revize isterken)
- Zaman damgali gecmis

### 5.5 Yorum ve Aktivite Modulu
- Is bazli yorumlar
- Versiyona bagli yorumlar
- Sistem olaylari: yukleme, durum degisimi, onay, revize

### 5.6 Bildirim Modulu
- Uygulama ici bildirimler
- E-posta bildirimi (faz 1.1)
- Olay tetikleyici yapisi

## 6. Veri Modeli

Asagidaki model, Supabase Postgres uzerinde kurulacak cekirdek yapiyi tanimlar.

### `profiles`
- `id` uuid, PK, auth user id
- `full_name` text
- `email` text
- `role` enum: `admin | agency | client`
- `avatar_url` text nullable
- `is_active` boolean
- `created_at` timestamptz

### `brands`
- `id` uuid, PK
- `name` text
- `slug` text unique
- `logo_url` text nullable
- `industry` text nullable
- `client_company_name` text nullable
- `created_by` uuid FK -> profiles.id
- `created_at` timestamptz

### `brand_members`
- `id` uuid, PK
- `brand_id` uuid FK -> brands.id
- `profile_id` uuid FK -> profiles.id
- `member_type` enum: `agency | client`
- `title` text nullable
- `created_at` timestamptz

### `projects`
- `id` uuid, PK
- `brand_id` uuid FK -> brands.id
- `name` text
- `description` text nullable
- `status` enum: `active | archived | completed`
- `start_date` date nullable
- `end_date` date nullable
- `created_by` uuid FK -> profiles.id
- `created_at` timestamptz

### `tasks`
- `id` uuid, PK
- `project_id` uuid FK -> projects.id
- `brand_id` uuid FK -> brands.id
- `title` text
- `description` text nullable
- `content_type` enum: `social_post | story | reel | banner | video | copy | other`
- `status` enum:
  - `draft`
  - `internal_review`
  - `client_review`
  - `revision`
  - `approved`
  - `ready_to_publish`
  - `completed`
- `priority` enum: `low | medium | high`
- `due_date` timestamptz nullable
- `assigned_to` uuid FK -> profiles.id nullable
- `created_by` uuid FK -> profiles.id
- `current_version_id` uuid nullable
- `created_at` timestamptz
- `updated_at` timestamptz

### `task_versions`
- `id` uuid, PK
- `task_id` uuid FK -> tasks.id
- `version_number` integer
- `title` text nullable
- `description` text nullable
- `created_by` uuid FK -> profiles.id
- `change_summary` text nullable
- `created_at` timestamptz

### `assets`
- `id` uuid, PK
- `task_id` uuid FK -> tasks.id
- `task_version_id` uuid FK -> task_versions.id nullable
- `file_name` text
- `file_path` text
- `file_type` text
- `mime_type` text
- `file_size` bigint
- `uploaded_by` uuid FK -> profiles.id
- `created_at` timestamptz

### `comments`
- `id` uuid, PK
- `task_id` uuid FK -> tasks.id
- `task_version_id` uuid FK -> task_versions.id nullable
- `author_id` uuid FK -> profiles.id
- `body` text
- `comment_type` enum: `general | revision_request | approval_note | internal_note`
- `is_internal` boolean default false
- `created_at` timestamptz

### `approvals`
- `id` uuid, PK
- `task_id` uuid FK -> tasks.id
- `task_version_id` uuid FK -> task_versions.id
- `actor_id` uuid FK -> profiles.id
- `decision` enum: `approved | revision_requested`
- `note` text nullable
- `created_at` timestamptz

### `status_history`
- `id` uuid, PK
- `task_id` uuid FK -> tasks.id
- `from_status` text nullable
- `to_status` text
- `changed_by` uuid FK -> profiles.id
- `reason` text nullable
- `created_at` timestamptz

### `notifications`
- `id` uuid, PK
- `profile_id` uuid FK -> profiles.id
- `type` enum: `task_assigned | comment_added | status_changed | approval_requested | revision_requested`
- `title` text
- `body` text
- `link` text nullable
- `is_read` boolean default false
- `created_at` timestamptz

## 7. Iliski Kurallari

- Bir marka, birden fazla projeye sahiptir.
- Bir proje, birden fazla is kartina sahiptir.
- Bir is kartinin birden fazla versiyonu olabilir.
- Onay karari her zaman belirli bir versiyona bagli olmalidir.
- Yorumlar genel olarak is kartina veya spesifik versiyona baglanabilir.
- Musteri sadece bagli oldugu marka altindaki kayitlari gorebilir.
- Ic notlar musteriye gosterilmez.

## 8. Durum Gecisleri

Standart durum akisi:

1. `draft`
2. `internal_review`
3. `client_review`
4. `revision`
5. `approved`
6. `ready_to_publish`
7. `completed`

Kurallar:
- `draft` -> `internal_review`: ajans ekibi
- `internal_review` -> `client_review`: admin veya yetkili ajans kullanicisi
- `client_review` -> `revision`: musteri revize isterse
- `client_review` -> `approved`: musteri onay verirse
- `revision` -> `internal_review` veya `client_review`: yeni versiyonla tekrar gonderilir
- `approved` -> `ready_to_publish`: ajans operasyonu
- `ready_to_publish` -> `completed`: is teslim/yayin sonrasi

## 9. Kullanici Akislari

### Akis 1: Ajans yeni is olusturur
1. Ajans kullanicisi marka secer
2. Proje icinde yeni is karti olusturur
3. Ilk dosya/icerik versiyonunu yukler
4. Durum `draft` olur
5. Gerekirse ekip ici yorum eklenir

### Akis 2: Ic onay sureci
1. Sorumlu kisi isi `internal_review` durumuna alir
2. Admin veya yonetici ekip icerigi inceler
3. Ic yorum ekler veya duzeltme ister
4. Hazirsa musteri onayina gonderilir

### Akis 3: Musteri onayi
1. Sistem musteriye bildirim gonderir
2. Musteri gorev detayinda son versiyonu acar
3. Onizleme ve onceki yorumlari inceler
4. `Onayla` veya `Revize Iste` secenegini kullanir
5. Karar `approvals` ve `status_history` tablolarina yazilir

### Akis 4: Revize dongusu
1. Musteri revize ister
2. Is durumu `revision` olur
3. Ajans yeni versiyon olusturur
4. Degisiklik ozeti girer
5. Is tekrar onay surecine alinir

### Akis 5: Yayin ve kapanis
1. Musteri onayi alinan is `approved` olur
2. Operasyon ekibi isi `ready_to_publish` durumuna ceker
3. Yayin veya teslim sonrasi `completed` yapar

## 10. Yetkilendirme ve Guvenlik

Supabase Auth + Row Level Security kullanilmalidir.

### Rol bazli erisim
- Admin: tam erisim
- Agency: bagli oldugu marka/projelerde tam operasyonel erisim
- Client: sadece kendi marka verileri, ic notlar haric

### RLS prensipleri
- `profiles`: kullanici kendi profilini gorebilir, admin hepsini gorebilir
- `brands`, `projects`, `tasks`: ilgili marka uyeligine gore filtrelenir
- `comments`: `is_internal = true` olan kayitlar client rolune kapatilir
- `approvals`: sadece ilgili marka uyeleri gorebilir
- `assets`: sadece ilgili task yetkisine sahip olanlar indirebilir

## 11. Frontend Mimari Onerisi

### App Router bolumleme
- `(auth)` kimlik sayfalari
- `(dashboard)` admin + ajans paneli
- `(client)` musteri paneli

### Onerilen klasor yapisi

```txt
src/
  app/
    (auth)/
    (dashboard)/
    (client)/
    api/
  components/
    ui/
    layout/
    dashboard/
    tasks/
    brands/
    comments/
    approvals/
  features/
    auth/
    brands/
    projects/
    tasks/
    approvals/
    notifications/
  lib/
    supabase/
    auth/
    utils/
    validations/
  types/
```

### UI prensipleri
- Sol sidebar + ust topbar
- Kart tabanli dashboard
- Durum badge sistemi
- Task detayinda iki kolon:
  - sol: onizleme / versiyonlar
  - sag: yorumlar / aksiyonlar / gecmis
- Mobilde alt alta stack yapi

## 12. Faz 1 MVP Kapsami

Ilk surumde mutlaka olmasi gerekenler:
- Giris ve rol bazli panel yonlendirmesi
- Marka yonetimi
- Proje ve is karti yonetimi
- Dosya yukleme
- Versiyon olusturma
- Yorum sistemi
- Musteri onay / revize aksiyonlari
- Durum gecmisinin tutulmasi
- Uygulama ici bildirimler

Bekleyebilecekler:
- Takvim
- Gantt / raporlama
- E-posta entegrasyonu
- WhatsApp entegrasyonu
- Gelişmis medya annotation

## 13. Uygulama Sirasi

### Asama 1: Altyapi
- Next.js projesi kur
- Tailwind ve shadcn/ui entegre et
- Supabase proje baglantisi kur
- Temel layout ve design tokenlarini tanimla

### Asama 2: Kimlik ve Roller
- Auth akisi
- `profiles` tablosu
- rol bazli middleware

### Asama 3: Cekirdek veri yapisi
- `brands`
- `projects`
- `tasks`
- `task_versions`
- `comments`
- `approvals`
- `status_history`

### Asama 4: Dashboard ve liste ekranlari
- Dashboard ozet kartlari
- Marka/proje/task listeleri
- filtre ve arama

### Asama 5: Task detay deneyimi
- Dosya yukleme
- Onizleme
- Yorum paneli
- Onay/revize butonlari
- Versiyon gecmisi

### Asama 6: Bildirimler ve ince ayar
- In-app notification center
- Bos durumlar
- Mobil optimizasyon
- RLS ve edge case testleri

## 14. Karar Onerileri

Baslangic icin operasyonel sadelik acisindan:
- Proje ve task ayrimini koruyalim
- Versiyonu ayri tablo olarak tutalim
- Musteri panelini admin panelinden route group ile ayiralim
- Onay kararini task yerine task version bazli kaydedelim
- Ic yorumlar icin `is_internal` alanini zorunlu kullanalim
