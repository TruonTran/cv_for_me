import { createContext } from "react";
import type { L } from "../data/cv";

export type Lang = "vi" | "en";

export const ui = {
  vi: {
    nav: {
      about: "Giới thiệu",
      education: "Học vấn",
      experience: "Kinh nghiệm",
      skills: "Kỹ năng",
      projects: "Dự án",
      certificates: "Chứng chỉ",
      contact: "Liên hệ",
    },
    hero: { viewCv: "Xem CV", download: "Tải PDF", contact: "Liên hệ" },
    about: { objectives: "Mục tiêu", strengths: "Điểm mạnh" },
    projects: {
      role: "Vai trò",
      features: "Tính năng",
      code: "Mã nguồn",
      demo: "Xem demo",
      close: "Đóng",
    },
    certs: { view: "Xem chứng chỉ" },
    contact: {
      name: "Họ tên",
      email: "Email",
      message: "Nội dung",
      send: "Gửi",
      required: "Vui lòng nhập đầy đủ và đúng email.",
    },
  },
  en: {
    nav: {
      about: "About",
      education: "Education",
      experience: "Experience",
      skills: "Skills",
      projects: "Projects",
      certificates: "Certificates",
      contact: "Contact",
    },
    hero: {
      viewCv: "View CV",
      download: "Download PDF",
      contact: "Contact Me",
    },
    about: { objectives: "Objectives", strengths: "Strengths" },
    projects: {
      role: "Role",
      features: "Key features",
      code: "Source code",
      demo: "Live demo",
      close: "Close",
    },
    certs: { view: "View certificate" }, 
    contact: {
      name: "Name",
      email: "Email",
      message: "Message",
      send: "Send",
      required: "Please fill in all fields with a valid email.",
    },
  },
};

export type Ctx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  tr: (v: L) => string;
  t: typeof ui.vi;
};

export const LangCtx = createContext<Ctx>(null!);
