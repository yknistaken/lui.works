import type { MockSession } from "@/types/auth";

type DemoUser = MockSession & {
  password: string;
};

export const demoUsers: DemoUser[] = [
  {
    email: "cihad@lui.works",
    password: "Cihad123!",
    role: "admin",
    name: "Cihad",
  },
  {
    email: "kaan@lui.works",
    password: "Kaan123!",
    role: "admin",
    name: "Kaan",
  },
  {
    email: "hilal@lui.works",
    password: "Hilal123!",
    role: "team",
    name: "Hilal",
  },
  {
    email: "busra@lui.works",
    password: "Busra123!",
    role: "team",
    name: "Büşra",
  },
  {
    email: "selin@lui.works",
    password: "Selin123!",
    role: "client",
    name: "Selin Hanım",
    brandIds: ["evcil-solar-enerji"],
  },
  {
    email: "muharrem@lui.works",
    password: "Muharrem123!",
    role: "client",
    name: "Muharrem Bey",
    brandIds: ["evcil-solar-enerji"],
  },
  {
    email: "mustafa@lui.works",
    password: "Mustafa123!",
    role: "client",
    name: "Mustafa Bey",
    brandIds: ["evcil-solar-enerji"],
  },
  {
    email: "kadir@lui.works",
    password: "Kadir123!",
    role: "client",
    name: "Kadir Bey",
    brandIds: ["evc-charge"],
  },
  {
    email: "fatih@lui.works",
    password: "Fatih123!",
    role: "client",
    name: "Fatih Bey",
    brandIds: ["evc-charge"],
  },
  {
    email: "pelin@lui.works",
    password: "Pelin123!",
    role: "client",
    name: "Pelin Hanım",
    brandIds: ["pn-study"],
  },
  {
    email: "yunus@lui.works",
    password: "Yunus123!",
    role: "client",
    name: "Yunus Bey",
    brandIds: ["ozen-mensucat"],
  },
  {
    email: "sertan@lui.works",
    password: "Sertan123!",
    role: "client",
    name: "Sertan Bey",
    brandIds: ["ozen-mensucat"],
  },
  {
    email: "caner@lui.works",
    password: "Caner123!",
    role: "client",
    name: "Caner Bey",
    brandIds: ["wissen-tech"],
  },
  {
    email: "cetin@lui.works",
    password: "Cetin123!",
    role: "client",
    name: "Çetin Bey",
    brandIds: ["wissen-tech"],
  },
];
