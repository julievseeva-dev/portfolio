// Список кейсов для секции "Selected work".
// Чтобы поменять название, теги или картинку — правь здесь.
// Картинки лежат в папке public/work.
// href — ссылка на страницу кейса (пока "#", страниц кейсов ещё нет).

export type Project = {
  title: string;
  tags: string;
  cover: string;
  href: string;
};

export const projects: Project[] = [
  {
    title: "Angles — UX/UI for a cinematic reference library",
    tags: "Product design · UI/UX · AI",
    cover: "/work/cover-1.png",
    href: "#",
  },
  {
    title: "E-payment solution",
    tags: "UI/UX · Fintech · Web",
    cover: "/work/cover-2.png",
    href: "#",
  },
  {
    title: "Travel app",
    tags: "Product design · Mobile",
    cover: "/work/cover-3.png",
    href: "#",
  },
  {
    title: "Cryptocurrency app",
    tags: "Product design · Fintech",
    cover: "/work/cover-4.png",
    href: "#",
  },
  {
    title: "Vintage resale app",
    tags: "Product design · E-commerce",
    cover: "/work/cover-5.png",
    href: "#",
  },
  {
    title: "Full branding for a VPN app",
    tags: "Branding · Product design",
    cover: "/work/cover-6.jpg",
    href: "#",
  },
];
