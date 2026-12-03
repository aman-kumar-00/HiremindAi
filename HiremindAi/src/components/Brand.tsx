import { BrainCircuit } from "lucide-react";
import { Link } from "react-router-dom";

type BrandProps = {
  className?: string;
};

function Brand({ className = "" }: BrandProps) {
  return (
    <Link className={`brand ${className}`.trim()} to="/" aria-label="HireMind.AI home">
      <span className="brand-mark" aria-hidden="true">
        <BrainCircuit />
      </span>
      <span>
        HireMind<span className="brand-accent">.AI</span>
      </span>
    </Link>
  );
}

export default Brand;
