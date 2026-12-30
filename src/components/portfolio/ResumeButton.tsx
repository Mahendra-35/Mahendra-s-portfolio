import { Link } from "@tanstack/react-router";
import { Download, FileText } from "lucide-react";
import { Button, type ButtonProps } from "@/components/ui/button";
import { profile } from "@/lib/portfolio-data";

/** Downloads the résumé PDF when one is set; otherwise opens the web résumé. */
export function ResumeButton({
  variant = "glass",
  size = "pill",
  className,
  onNavigate,
}: {
  variant?: NonNullable<ButtonProps["variant"]>;
  size?: NonNullable<ButtonProps["size"]>;
  className?: string | undefined;
  onNavigate?: () => void;
}) {
  return (
    <Button asChild variant={variant} size={size} className={className}>
      {profile.resume ? (
        <a href={profile.resume} download={profile.resumeFileName}>
          <Download aria-hidden="true" /> Download résumé
        </a>
      ) : (
        <Link to="/resume" {...(onNavigate ? { onClick: onNavigate } : {})}>
          <FileText aria-hidden="true" /> View résumé
        </Link>
      )}
    </Button>
  );
}
