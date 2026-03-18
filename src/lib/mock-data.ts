import type { MockSession } from "@/types/auth";

export type TaskStatus =
  | "draft"
  | "internal_review"
  | "client_review"
  | "revision_requested"
  | "updated"
  | "approved"
  | "ready_to_publish"
  | "completed";

export type ApprovalDecision = "approved" | "revision_requested";
export type SocialPlatform = "Instagram" | "Facebook" | "TikTok" | "LinkedIn" | "YouTube";
export type BrandStatus = "active" | "inactive";
export type RequestStatus =
  | "new_request"
  | "in_review"
  | "accepted"
  | "planned"
  | "rejected"
  | "completed";
export type RequestPriority = "dusuk" | "orta" | "yuksek" | "acil";

export type ClientContact = {
  id: string;
  name: string;
  email: string;
  phone: string;
  isManager: boolean;
};

export type MockBrand = {
  id: string;
  name: string;
  slug: string;
  industry: string;
  sector: string;
  description: string;
  clientCompanyName: string;
  clientManager: string[];
  clientContacts: ClientContact[];
  clientContactEmail: string;
  clientManagerName: string;
  clientManagerPhone: string;
  agencyManager: string;
  assignedTeamMembers: string[];
  activeSocialPlatforms: SocialPlatform[];
  status: BrandStatus;
  logoUrl: string | null;
  accent: string;
  summary: string;
};

export type MockProject = {
  id: string;
  brandId: string;
  name: string;
  code: string;
  status: "active" | "completed";
  summary: string;
};

export type MockTask = {
  id: string;
  projectId: string;
  brandId: string;
  title: string;
  platform: SocialPlatform;
  contentType: string;
  status: TaskStatus;
  dueDate: string;
  scheduledDate: string;
  scheduledTime: string;
  updatedAt: string;
  assignee: string;
  brief: string;
  caption: string;
  optionalFileName: string | null;
  thumbnailUrl: string | null;
  previewUrl: string | null;
  originalFileUrl: string | null;
  mediaType: "image" | "video" | "document" | "other" | null;
  previewLabel: string;
  previewType: string;
  currentVersionId: string;
};

export type MockTaskVersion = {
  id: string;
  taskId: string;
  versionNumber: number;
  label: string;
  title: string;
  createdAt: string;
  createdBy: string;
  changeSummary: string;
  previewSummary: string;
  thumbnailUrl: string | null;
  previewUrl: string | null;
  originalFileUrl: string | null;
  mediaType: "image" | "video" | "document" | "other" | null;
};

export type MockComment = {
  id: string;
  taskId: string;
  taskVersionId: string;
  authorName: string;
  authorRole: "admin" | "team" | "client";
  body: string;
  createdAt: string;
  isInternal: boolean;
};

export type MockApproval = {
  id: string;
  taskId: string;
  taskVersionId: string;
  actorName: string;
  actorRole: "team" | "client";
  decision: ApprovalDecision;
  note: string;
  createdAt: string;
};

export type MockRequest = {
  id: string;
  brandId: string;
  clientUserId: string;
  clientName: string;
  title: string;
  description: string;
  platform: SocialPlatform;
  contentType: string;
  requestedPublishDate: string;
  dueDate: string;
  priority: RequestPriority;
  attachmentName: string | null;
  attachmentUrl: string | null;
  mediaType: "image" | "video" | "document" | "other" | null;
  note: string;
  status: RequestStatus;
  requesterName: string;
  requesterEmail: string;
  assignedTo: string | null;
  createdAt: string;
  updatedAt: string;
  convertedTaskId: string | null;
};

export const brands: MockBrand[] = [
  {
    id: "evcil-solar-enerji",
    name: "Evcil Solar Enerji",
    slug: "evcil-solar-enerji",
    industry: "Yenilenebilir Enerji",
    sector: "Yenilenebilir Enerji",
    description: "Güneş enerjisi çözümleri için kurumsal iletişim, yatırım dönüşü ve saha başarı içerikleri.",
    clientCompanyName: "Evcil Solar Enerji",
    clientManager: ["Selin Hanım", "Muharrem Bey", "Mustafa Bey"],
    clientContacts: [
      { id: "contact-evcil-selin", name: "Selin Hanım", email: "selin@lui.works", phone: "+90 532 101 10 10", isManager: true },
      { id: "contact-evcil-muharrem", name: "Muharrem Bey", email: "muharrem@lui.works", phone: "+90 532 101 10 11", isManager: true },
      { id: "contact-evcil-mustafa", name: "Mustafa Bey", email: "mustafa@lui.works", phone: "+90 532 101 10 12", isManager: true },
    ],
    clientContactEmail: "selin@lui.works",
    clientManagerName: "Selin Hanım",
    clientManagerPhone: "+90 532 101 10 10",
    agencyManager: "Cihad",
    assignedTeamMembers: ["Kaan", "Hilal"],
    activeSocialPlatforms: ["Instagram", "LinkedIn", "YouTube"],
    status: "active",
    logoUrl: "https://placehold.co/160x160/e2e8f0/0f172a?text=ESE",
    accent: "from-amber-200 via-orange-100 to-white",
    summary: "Güneş enerjisi çözümleri için kurumsal içerik, lansman ve performans iletişim akışları.",
  },
  {
    id: "evc-charge",
    name: "EVC CHARGE",
    slug: "evc-charge",
    industry: "Elektrikli Arac Sarj Cozumleri",
    sector: "Elektrikli Araç Şarj Çözümleri",
    description: "Şarj istasyonu ürünleri için sosyal medya, ürün tanıtımı ve teknik anlatım içerikleri.",
    clientCompanyName: "EVC CHARGE",
    clientManager: ["Kadir Bey", "Fatih Bey"],
    clientContacts: [
      { id: "contact-evc-kadir", name: "Kadir Bey", email: "kadir@lui.works", phone: "+90 533 202 20 20", isManager: true },
      { id: "contact-evc-fatih", name: "Fatih Bey", email: "fatih@lui.works", phone: "+90 533 202 20 21", isManager: true },
    ],
    clientContactEmail: "kadir@lui.works",
    clientManagerName: "Kadir Bey",
    clientManagerPhone: "+90 533 202 20 20",
    agencyManager: "Kaan",
    assignedTeamMembers: ["Büşra", "Cihad"],
    activeSocialPlatforms: ["Instagram", "Facebook", "LinkedIn"],
    status: "active",
    logoUrl: "https://placehold.co/160x160/dbeafe/0f172a?text=EVC",
    accent: "from-sky-200 via-cyan-100 to-white",
    summary: "Şarj istasyonu ürünleri için sosyal medya, teknik anlatım ve kampanya operasyonu.",
  },
  {
    id: "pn-study",
    name: "Pn Study",
    slug: "pn-study",
    industry: "Egitim",
    sector: "Eğitim",
    description: "Başvuru dönemleri, öğrenci deneyimi ve kayıt iletişimi için içerik planlama yapısı.",
    clientCompanyName: "Pn Study",
    clientManager: ["Pelin Hanım"],
    clientContacts: [
      { id: "contact-pn-pelin", name: "Pelin Hanım", email: "pelin@lui.works", phone: "+90 534 303 30 30", isManager: true },
    ],
    clientContactEmail: "pelin@lui.works",
    clientManagerName: "Pelin Hanım",
    clientManagerPhone: "+90 534 303 30 30",
    agencyManager: "Cihad",
    assignedTeamMembers: ["Hilal", "Büşra"],
    activeSocialPlatforms: ["Instagram", "TikTok", "YouTube"],
    status: "active",
    logoUrl: "https://placehold.co/160x160/fef3c7/0f172a?text=PN",
    accent: "from-violet-200 via-fuchsia-100 to-white",
    summary: "Eğitim ve öğrenci topluluğu için sezonluk içerik planlama ve başvuru dönemi kampanyaları.",
  },
  {
    id: "ozen-mensucat",
    name: "Ozen Mensucat",
    slug: "ozen-mensucat",
    industry: "Tekstil",
    sector: "Tekstil",
    description: "Kurumsal tekstil markası için koleksiyon, fuar ve işveren markası içerikleri.",
    clientCompanyName: "Ozen Mensucat",
    clientManager: ["Yunus Bey", "Sertan Bey"],
    clientContacts: [
      { id: "contact-ozen-yunus", name: "Yunus Bey", email: "yunus@lui.works", phone: "+90 535 404 40 40", isManager: true },
      { id: "contact-ozen-sertan", name: "Sertan Bey", email: "sertan@lui.works", phone: "+90 535 404 40 41", isManager: true },
    ],
    clientContactEmail: "yunus@lui.works",
    clientManagerName: "Yunus Bey",
    clientManagerPhone: "+90 535 404 40 40",
    agencyManager: "Kaan",
    assignedTeamMembers: ["Kaan", "Büşra"],
    activeSocialPlatforms: ["Instagram", "LinkedIn", "Facebook"],
    status: "active",
    logoUrl: "https://placehold.co/160x160/d1fae5/0f172a?text=OZ",
    accent: "from-emerald-200 via-teal-100 to-white",
    summary: "Kurumsal tekstil markası için fuar, koleksiyon ve işveren markası içerikleri.",
  },
  {
    id: "wissen-tech",
    name: "Wissen Tech",
    slug: "wissen-tech",
    industry: "Yazilim ve Teknoloji",
    sector: "Yazılım ve Teknoloji",
    description: "B2B teknoloji ürünleri için thought leadership, webinar ve ürün lansman içerikleri.",
    clientCompanyName: "Wissen Tech",
    clientManager: ["Caner Bey", "Çetin Bey"],
    clientContacts: [
      { id: "contact-wissen-caner", name: "Caner Bey", email: "caner@lui.works", phone: "+90 536 505 50 51", isManager: true },
      { id: "contact-wissen-cetin", name: "Çetin Bey", email: "cetin@lui.works", phone: "+90 536 505 50 50", isManager: true },
    ],
    clientContactEmail: "caner@lui.works",
    clientManagerName: "Caner Bey",
    clientManagerPhone: "+90 536 505 50 50",
    agencyManager: "Cihad",
    assignedTeamMembers: ["Cihad", "Hilal"],
    activeSocialPlatforms: ["LinkedIn", "YouTube", "Instagram"],
    status: "active",
    logoUrl: "https://placehold.co/160x160/e0f2fe/0f172a?text=WT",
    accent: "from-cyan-200 via-sky-100 to-white",
    summary: "B2B teknoloji ürünleri için thought leadership, lansman ve ürün tanıtım içerikleri.",
  },
];

export const projects: MockProject[] = [
  {
    id: "project-evcil-q2",
    brandId: "evcil-solar-enerji",
    name: "Q2 Enerji Dönüşümü Kampanyası",
    code: "ESE-26-02",
    status: "active",
    summary: "Kurumsal enerji dönüşümü iletişimi ve saha başarı hikayeleri.",
  },
  {
    id: "project-evc-launch",
    brandId: "evc-charge",
    name: "Yeni İstasyon Lansmanı",
    code: "EVC-26-03",
    status: "active",
    summary: "Yeni nesil sarj istasyonlari icin urun ve kampanya iletisimleri.",
  },
  {
    id: "project-pn-admission",
    brandId: "pn-study",
    name: "Basvuru Donemi Iletisimi",
    code: "PNS-26-01",
    status: "active",
    summary: "Aday ogrenciler icin donemsel farkindalik ve basvuru odakli icerik planlamasi.",
  },
  {
    id: "project-ozen-collection",
    brandId: "ozen-mensucat",
    name: "Yeni Koleksiyon Tanitimi",
    code: "OZM-26-04",
    status: "active",
    summary: "Yeni koleksiyon, fuar ve kurumsal tanitim icerikleri.",
  },
  {
    id: "project-wissen-launch",
    brandId: "wissen-tech",
    name: "B2B Urun Lansmani",
    code: "WIS-26-05",
    status: "active",
    summary: "SaaS urunu icin demo, webinar ve thought leadership akisi.",
  },
];

export const tasks: MockTask[] = [
  {
    id: "task-evcil-case-video",
    projectId: "project-evcil-q2",
    brandId: "evcil-solar-enerji",
    title: "Saha Basari Hikayesi Video Kurgusu",
    platform: "YouTube",
    contentType: "Video",
    status: "client_review",
    dueDate: "22 Mar 2026",
    scheduledDate: "2026-03-22",
    scheduledTime: "11:00",
    updatedAt: "Bugun 10:12",
    assignee: "Hilal Team",
    brief: "Kurumsal musterinin panel yatirimi sonrasi elde ettigi tasarruf hikayesi.",
    caption: "Gercek bir saha orneginde gunes enerjisinin yatirima donusunu anlatıyoruz.",
    optionalFileName: "evcil-case-v2.mp4",
    thumbnailUrl: null,
    previewUrl: null,
    originalFileUrl: null,
    mediaType: "video",
    previewLabel: "16:9 video onizleme",
    previewType: "Video kurgusu",
    currentVersionId: "version-evcil-case-video-v2",
  },
  {
    id: "task-evc-carousel",
    projectId: "project-evc-launch",
    brandId: "evc-charge",
    title: "Istasyon Ozellikleri Carousel Seti",
    platform: "Instagram",
    contentType: "Post",
    status: "revision_requested",
    dueDate: "21 Mar 2026",
    scheduledDate: "2026-03-21",
    scheduledTime: "14:00",
    updatedAt: "Bugun 09:40",
    assignee: "Busra Team",
    brief: "Yeni sarj istasyonunun teknik ozelliklerini anlatan 6 slide carousel.",
    caption: "Yeni nesil sarj istasyonumuzla hiz ve guvenlik bir arada.",
    optionalFileName: "evc-carousel-v1.fig",
    thumbnailUrl: null,
    previewUrl: null,
    originalFileUrl: null,
    mediaType: "document",
    previewLabel: "4:5 carousel",
    previewType: "Sosyal medya tasarimi",
    currentVersionId: "version-evc-carousel-v1",
  },
  {
    id: "task-pn-reels",
    projectId: "project-pn-admission",
    brandId: "pn-study",
    title: "Basvuru Donemi Reels Serisi",
    platform: "Instagram",
    contentType: "Reels",
    status: "approved",
    dueDate: "18 Mar 2026",
    scheduledDate: "2026-03-18",
    scheduledTime: "16:30",
    updatedAt: "Dun 17:15",
    assignee: "Hilal Team",
    brief: "Ogrenci deneyimi ve basvuru tarihlerini anlatan hizli reels akisi.",
    caption: "Basvuru donemi basladi. Son tarihleri kacirmayin.",
    optionalFileName: "pn-reels-v3.mp4",
    thumbnailUrl: null,
    previewUrl: null,
    originalFileUrl: null,
    mediaType: "video",
    previewLabel: "9:16 motion",
    previewType: "Reels kurgusu",
    currentVersionId: "version-pn-reels-v3",
  },
  {
    id: "task-ozen-banner",
    projectId: "project-ozen-collection",
    brandId: "ozen-mensucat",
    title: "Koleksiyon Lansman Banner Seti",
    platform: "LinkedIn",
    contentType: "Banner",
    status: "internal_review",
    dueDate: "24 Mar 2026",
    scheduledDate: "2026-03-24",
    scheduledTime: "10:30",
    updatedAt: "Dun 15:05",
    assignee: "Kaan Team",
    brief: "Kurumsal koleksiyon lansmani icin fuar odakli banner varyasyonlari.",
    caption: "Yeni koleksiyonumuzu sektore ozel etkinlikte tanitiyoruz.",
    optionalFileName: "ozen-banner-v2.psd",
    thumbnailUrl: null,
    previewUrl: null,
    originalFileUrl: null,
    mediaType: "document",
    previewLabel: "1200x628 banner",
    previewType: "Banner tasarimi",
    currentVersionId: "version-ozen-banner-v2",
  },
  {
    id: "task-wissen-webinar",
    projectId: "project-wissen-launch",
    brandId: "wissen-tech",
    title: "Webinar Davet Gorseli ve Metni",
    platform: "LinkedIn",
    contentType: "Post",
    status: "client_review",
    dueDate: "20 Mar 2026",
    scheduledDate: "2026-03-20",
    scheduledTime: "09:00",
    updatedAt: "Bugun 08:20",
    assignee: "Cihad Team",
    brief: "Webinar kayit toplamak icin davet gorseli ve tanitim copy seti.",
    caption: "Canli webinarimiza katilin, urunun is akisiniza etkisini birlikte konusalim.",
    optionalFileName: "wissen-webinar-v2.pdf",
    thumbnailUrl: null,
    previewUrl: null,
    originalFileUrl: null,
    mediaType: "document",
    previewLabel: "Webinar duyuru seti",
    previewType: "LinkedIn iletişimi",
    currentVersionId: "version-wissen-webinar-v2",
  },
];

export const taskVersions: MockTaskVersion[] = [
  {
    id: "version-evcil-case-video-v1",
    taskId: "task-evcil-case-video",
    versionNumber: 1,
    label: "V1",
    title: "Ilk saha hikayesi kurgusu",
    createdAt: "16 Mar 2026",
    createdBy: "Hilal Team",
    changeSummary: "Musteri hikayesi ve enerji tasarrufu verileri ilk kez işlendi.",
    previewSummary: "Acilis, saha goruntusu ve sonucta tasarruf verisi ile anlatim yapisi.",
    thumbnailUrl: null,
    previewUrl: null,
    originalFileUrl: null,
    mediaType: "video",
  },
  {
    id: "version-evcil-case-video-v2",
    taskId: "task-evcil-case-video",
    versionNumber: 2,
    label: "V2",
    title: "Yonetici notlari sonrasi guncel kurgu",
    createdAt: "18 Mar 2026",
    createdBy: "Hilal Team",
    changeSummary: "Logo gecisleri yumusatildi ve son ekran daha kurumsal hale getirildi.",
    previewSummary: "Kurumsal tona yakinlastirilmis guncel saha hikayesi videosu.",
    thumbnailUrl: null,
    previewUrl: null,
    originalFileUrl: null,
    mediaType: "video",
  },
  {
    id: "version-evc-carousel-v1",
    taskId: "task-evc-carousel",
    versionNumber: 1,
    label: "V1",
    title: "Teknik ozellik carousel ilk taslak",
    createdAt: "18 Mar 2026",
    createdBy: "Busra Team",
    changeSummary: "Guc, ekran ve baglanti ozellikleri 6 slide yapida sunuldu.",
    previewSummary: "Yeni istasyonun one cikan teknik faydalari tek akista veriliyor.",
    thumbnailUrl: null,
    previewUrl: null,
    originalFileUrl: null,
    mediaType: "document",
  },
  {
    id: "version-pn-reels-v1",
    taskId: "task-pn-reels",
    versionNumber: 1,
    label: "V1",
    title: "Basvuru reels ilk draft",
    createdAt: "12 Mar 2026",
    createdBy: "Hilal Team",
    changeSummary: "Takvim ve basvuru basliklari hizli kurguda toplandi.",
    previewSummary: "Basvuru donemine giris yapan ilk reels versiyonu.",
    thumbnailUrl: null,
    previewUrl: null,
    originalFileUrl: null,
    mediaType: "video",
  },
  {
    id: "version-pn-reels-v2",
    taskId: "task-pn-reels",
    versionNumber: 2,
    label: "V2",
    title: "CTA guclendirildi",
    createdAt: "15 Mar 2026",
    createdBy: "Hilal Team",
    changeSummary: "CTA karti ve son ekran basvuru tarihleri ile guncellendi.",
    previewSummary: "Daha net tarihler ve daha hizli bir akış eklendi.",
    thumbnailUrl: null,
    previewUrl: null,
    originalFileUrl: null,
    mediaType: "video",
  },
  {
    id: "version-pn-reels-v3",
    taskId: "task-pn-reels",
    versionNumber: 3,
    label: "V3",
    title: "Onaylanan final reels",
    createdAt: "17 Mar 2026",
    createdBy: "Hilal Team",
    changeSummary: "Final renk duzeltmeleri tamamlandi.",
    previewSummary: "Yayina hazir reels final paketi.",
    thumbnailUrl: null,
    previewUrl: null,
    originalFileUrl: null,
    mediaType: "video",
  },
  {
    id: "version-ozen-banner-v1",
    taskId: "task-ozen-banner",
    versionNumber: 1,
    label: "V1",
    title: "Koleksiyon banner temel kompozisyon",
    createdAt: "15 Mar 2026",
    createdBy: "Kaan Team",
    changeSummary: "Urun crop ve koleksiyon basliklari yerlestirildi.",
    previewSummary: "Yeni koleksiyon duyurusu icin ana banner taslagi.",
    thumbnailUrl: null,
    previewUrl: null,
    originalFileUrl: null,
    mediaType: "document",
  },
  {
    id: "version-ozen-banner-v2",
    taskId: "task-ozen-banner",
    versionNumber: 2,
    label: "V2",
    title: "Fuar odakli guncellenmis banner",
    createdAt: "17 Mar 2026",
    createdBy: "Kaan Team",
    changeSummary: "Etkinlik tarihi ve stand bilgileri eklendi.",
    previewSummary: "Kurumsal etkinlik odakli ikinci banner versiyonu.",
    thumbnailUrl: null,
    previewUrl: null,
    originalFileUrl: null,
    mediaType: "document",
  },
  {
    id: "version-wissen-webinar-v1",
    taskId: "task-wissen-webinar",
    versionNumber: 1,
    label: "V1",
    title: "Webinar davet ilk draft",
    createdAt: "17 Mar 2026",
    createdBy: "Cihad Team",
    changeSummary: "Konusmaci ve tarih bilgileri ile ilk draft hazirlandi.",
    previewSummary: "Kayit odakli webinar duyuru seti ilk versiyonu.",
    thumbnailUrl: null,
    previewUrl: null,
    originalFileUrl: null,
    mediaType: "document",
  },
  {
    id: "version-wissen-webinar-v2",
    taskId: "task-wissen-webinar",
    versionNumber: 2,
    label: "V2",
    title: "Client review oncesi guncel versiyon",
    createdAt: "18 Mar 2026",
    createdBy: "Cihad Team",
    changeSummary: "Kayit CTA'si buyutuldu ve mesaj sadeleştirildi.",
    previewSummary: "Musteri onayina giden guncel webinar iletisim seti.",
    thumbnailUrl: null,
    previewUrl: null,
    originalFileUrl: null,
    mediaType: "document",
  },
];

export const comments: MockComment[] = [
  {
    id: "comment-evcil-1",
    taskId: "task-evcil-case-video",
    taskVersionId: "version-evcil-case-video-v2",
    authorName: "Selin Evcil",
    authorRole: "client",
    body: "Son ekrandaki tasarruf verisini biraz daha belirgin kullanalim.",
    createdAt: "Bugun 10:15",
    isInternal: false,
  },
  {
    id: "comment-evc-1",
    taskId: "task-evc-carousel",
    taskVersionId: "version-evc-carousel-v1",
    authorName: "Kadir EVC",
    authorRole: "client",
    body: "Ilk slide'da cihaz gorseli biraz daha buyuk olabilir.",
    createdAt: "Bugun 09:42",
    isInternal: false,
  },
  {
    id: "comment-pn-1",
    taskId: "task-pn-reels",
    taskVersionId: "version-pn-reels-v3",
    authorName: "Pelin Study",
    authorRole: "client",
    body: "Bu haliyle onayliyoruz, tarih ekranlari net gorunuyor.",
    createdAt: "Dun 17:18",
    isInternal: false,
  },
  {
    id: "comment-wissen-1",
    taskId: "task-wissen-webinar",
    taskVersionId: "version-wissen-webinar-v2",
    authorName: "Cetin Wissen",
    authorRole: "client",
    body: "Konusmaci unvani son satirda biraz daha sakin olsun.",
    createdAt: "Bugun 08:24",
    isInternal: false,
  },
];

export const approvals: MockApproval[] = [
  {
    id: "approval-pn-1",
    taskId: "task-pn-reels",
    taskVersionId: "version-pn-reels-v3",
    actorName: "Pelin Study",
    actorRole: "client",
    decision: "approved",
    note: "Bu versiyon onaylandi.",
    createdAt: "Dun 17:20",
  },
  {
    id: "approval-evc-1",
    taskId: "task-evc-carousel",
    taskVersionId: "version-evc-carousel-v1",
    actorName: "Kadir EVC",
    actorRole: "client",
    decision: "revision_requested",
    note: "Cihaz gorseli ve teknik tablo daha vurgulu olsun.",
    createdAt: "Bugun 09:45",
  },
];

export const requests: MockRequest[] = [
  {
    id: "request-evcil-1",
    brandId: "evcil-solar-enerji",
    clientUserId: "muharrem@lui.works",
    clientName: "Muharrem Bey",
    title: "Gunes Enerjisi ROI Infografik Talebi",
    description: "Kurumsal musterilere yonelik geri donus suresi infografik icerigi hazirlanmasi talep ediliyor.",
    platform: "LinkedIn",
    contentType: "Post",
    requestedPublishDate: "2026-03-26",
    dueDate: "2026-03-23",
    priority: "yuksek",
    attachmentName: "roi-verileri.xlsx",
    attachmentUrl: null,
    mediaType: "document",
    note: "B2B hedef kitleye uygun, veri odakli bir ton tercih edelim.",
    status: "new_request",
    requesterName: "Muharrem Evcil",
    requesterEmail: "muharrem@lui.works",
    assignedTo: null,
    createdAt: "Bugun 09:10",
    updatedAt: "Bugun 09:10",
    convertedTaskId: null,
  },
  {
    id: "request-evc-1",
    brandId: "evc-charge",
    clientUserId: "fatih@lui.works",
    clientName: "Fatih Bey",
    title: "Saha Kurulum Story Serisi",
    description: "Kurulum sahasindan 4 parcalik story icerigi planlanmasi.",
    platform: "Instagram",
    contentType: "Story",
    requestedPublishDate: "2026-03-25",
    dueDate: "2026-03-22",
    priority: "orta",
    attachmentName: null,
    attachmentUrl: null,
    mediaType: null,
    note: "Saha ekibinden gorsel bekleniyor.",
    status: "in_review",
    requesterName: "Fatih EVC",
    requesterEmail: "fatih@lui.works",
    assignedTo: "Busra Team",
    createdAt: "Dun 15:30",
    updatedAt: "Bugun 08:40",
    convertedTaskId: null,
  },
  {
    id: "request-ozen-1",
    brandId: "ozen-mensucat",
    clientUserId: "sertan@lui.works",
    clientName: "Sertan Bey",
    title: "Fuar Daveti Banner Talebi",
    description: "Sektor fuari icin duyuru ve davet banner'i talep edildi.",
    platform: "LinkedIn",
    contentType: "Banner",
    requestedPublishDate: "2026-03-28",
    dueDate: "2026-03-24",
    priority: "acil",
    attachmentName: "fuar-brief.pdf",
    attachmentUrl: null,
    mediaType: "document",
    note: "Stand numarasi ve salon bilgisi eklenmeli.",
    status: "accepted",
    requesterName: "Sertan Ozen",
    requesterEmail: "sertan@lui.works",
    assignedTo: "Kaan Team",
    createdAt: "Dun 12:05",
    updatedAt: "Dun 14:20",
    convertedTaskId: null,
  },
  {
    id: "request-wissen-1",
    brandId: "wissen-tech",
    clientUserId: "caner@lui.works",
    clientName: "Caner Bey",
    title: "Webinar Reminder Postu",
    description: "Planlanan webinar icin son hafta hatirlatma postu.",
    platform: "LinkedIn",
    contentType: "Post",
    requestedPublishDate: "2026-03-20",
    dueDate: "2026-03-19",
    priority: "yuksek",
    attachmentName: null,
    attachmentUrl: null,
    mediaType: null,
    note: "Mevcut webinar yaratıcı seti ile uyumlu olsun.",
    status: "planned",
    requesterName: "Caner Wissen",
    requesterEmail: "caner@lui.works",
    assignedTo: "Cihad Team",
    createdAt: "17 Mar 2026",
    updatedAt: "Bugun 08:00",
    convertedTaskId: "task-wissen-webinar",
  },
];

export type TaskDetail = MockTask & {
  brand: MockBrand;
  project: MockProject;
  currentVersion: MockTaskVersion;
  versions: MockTaskVersion[];
  comments: MockComment[];
  publicComments: MockComment[];
  approvals: MockApproval[];
  versionCount: number;
};

export type ActivityItem = {
  id: string;
  kind: "version" | "comment" | "approval";
  title: string;
  detail: string;
  createdAt: string;
};

const statusLabels: Record<TaskStatus, string> = {
  draft: "Taslak",
  internal_review: "Ic Onayda",
  client_review: "Musteri Onayinda",
  revision_requested: "Revize Istendi",
  updated: "Guncellendi",
  approved: "Onaylandi",
  ready_to_publish: "Yayina Hazir",
  completed: "Tamamlandi",
};

const requestStatusLabels: Record<RequestStatus, string> = {
  new_request: "Yeni Talep",
  in_review: "Inceleniyor",
  accepted: "Kabul Edildi",
  planned: "Planlandi",
  rejected: "Reddedildi",
  completed: "Tamamlandi",
};

export function getStatusLabel(status: TaskStatus) {
  return statusLabels[status];
}

export function getRequestStatusLabel(status: RequestStatus) {
  return requestStatusLabels[status];
}

export function getAllTaskDetails(): TaskDetail[] {
  return tasks.map((task) => {
    const brand = brands.find((item) => item.id === task.brandId)!;
    const project = projects.find((item) => item.id === task.projectId)!;
    const versions = taskVersions
      .filter((item) => item.taskId === task.id)
      .sort((a, b) => b.versionNumber - a.versionNumber);
    const currentVersion = versions.find((item) => item.id === task.currentVersionId) ?? versions[0];
    const taskComments = comments.filter((item) => item.taskId === task.id);
    const taskApprovals = approvals.filter((item) => item.taskId === task.id);

    return {
      ...task,
      brand,
      project,
      currentVersion,
      versions,
      comments: taskComments,
      publicComments: taskComments.filter((item) => !item.isInternal),
      approvals: taskApprovals,
      versionCount: versions.length,
    };
  });
}

export function getTaskDetailById(taskId: string) {
  return getAllTaskDetails().find((task) => task.id === taskId) ?? null;
}

export function getTaskActivity(taskId: string): ActivityItem[] {
  const detail = getTaskDetailById(taskId);

  if (!detail) {
    return [];
  }

  return [
    ...detail.versions.map((item) => ({
      id: item.id,
      kind: "version" as const,
      title: `${item.label} yüklendi`,
      detail: `${item.createdBy} | ${item.changeSummary}`,
      createdAt: item.createdAt,
    })),
    ...detail.comments.map((item) => ({
      id: item.id,
      kind: "comment" as const,
      title: `${item.authorName} yorum birakti`,
      detail: item.body,
      createdAt: item.createdAt,
    })),
    ...detail.approvals.map((item) => ({
      id: item.id,
      kind: "approval" as const,
      title: item.decision === "approved" ? "Onay verildi" : "Revize istendi",
      detail: `${item.actorName} | ${item.note}`,
      createdAt: item.createdAt,
    })),
  ];
}

export function getClientBrandIds(session: MockSession) {
  if (session.role !== "client") {
    return brands.map((item) => item.id);
  }

  return session.brandIds?.length ? session.brandIds : [];
}

export function getClientVisibleTasks(session: MockSession) {
  const brandIds = getClientBrandIds(session);
  return getAllTaskDetails().filter((item) => brandIds.includes(item.brandId));
}

export function getClientPendingApprovals(session: MockSession) {
  return getClientVisibleTasks(session).filter((item) => item.status === "client_review");
}

export function getClientBrands(session: MockSession) {
  const brandIds = getClientBrandIds(session);
  return brands.filter((item) => brandIds.includes(item.id));
}

export function getClientRequests(session: MockSession) {
  const brandIds = getClientBrandIds(session);
  return requests.filter((item) => brandIds.includes(item.brandId));
}
