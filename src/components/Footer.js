import { site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="bg-plum text-blush py-8 text-center">
      <p className="font-semibold">{site.name}</p>
      <p className="text-sm opacity-80 mt-1">
        &copy; 2026 All rights reserved.
      </p>
    </footer>
  );
}