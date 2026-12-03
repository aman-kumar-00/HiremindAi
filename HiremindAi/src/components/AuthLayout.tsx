import type { ReactNode } from "react";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import Brand from "./Brand";

type AuthLayoutProps = {
  children: ReactNode;
  cardClassName?: string;
};

function AuthLayout({ children, cardClassName = "" }: AuthLayoutProps) {
  return (
    <main className="auth-page page-shell">
      <Brand className="auth-brand" />
      <section className={`auth-card ${cardClassName}`.trim()}>
        <Link className="back-link" to="/">
          <ArrowLeft aria-hidden="true" />
          Back to home
        </Link>
        {children}
      </section>
    </main>
  );
}

export default AuthLayout;
