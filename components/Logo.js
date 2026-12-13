import Link from "next/link";

// লোগো: public/brand/logo.png (সাদা ব্যাকগ্রাউন্ড), logo-white.png (ডার্ক ফুটার)
export default function Logo({ light }) {
  return (
    <Link href="/" className={`logo ${light ? "logo--light" : ""}`} aria-label="Codenixa home">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={light ? "/brand/logo-white.png" : "/brand/logo.png"} alt="Codenixa: Innovating Ideas, Building Futures" width="882" height="180" />
    </Link>
  );
}
