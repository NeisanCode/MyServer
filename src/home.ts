const el = <T extends HTMLElement>(s: string) => document.querySelector(s) as T;
const box1 = el(".box-1");
const box2 = el(".box-2");
box1.addEventListener("click", () => (document.location = "/office-page"));
box2.addEventListener("click", () => (document.location = "/mobile-page"));
