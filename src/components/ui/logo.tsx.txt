
import Link from "next/link";
import { Cpu } from "lucide-react";

export default function Logo() {
  return (
    <Link href="/" className="brand-logo">

      <div className="brand-icon">
        <Cpu size={29} strokeWidth={1.8} />
        <span>SF</span>
      </div>

      <div className="brand-text">
        <h2>SiliconForge</h2>
        <p>TECHNOLOGIES</p>
      </div>

    </Link>
  );
}
