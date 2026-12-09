import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";

const BUTTON = "justify-start";

/** Dark panel in both themes: the `dark` class scopes the dark tokens to its contents. */
export function AboutPanel() {
  const { sections, bio, email } = siteConfig;

  return (
    <div className="overflow-hidden rounded-[22px] bg-code min-[801px]:rounded-[28px]">
      <div className="dark relative grid grid-cols-1 items-center gap-10 px-6 py-9 text-foreground min-[801px]:grid-cols-[1.2fr_0.8fr] min-[801px]:p-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-50 -right-40 size-130 rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--brand)_45%,transparent),transparent)]"
        />
        <div className="relative">
          <p className="font-mono text-[12.5px] font-semibold tracking-[0.12em] text-brand uppercase">
            {sections.about.eyebrow}
          </p>
          <h2 className="mt-3 mb-4 text-[clamp(32px,4.5vw,46px)]">{sections.about.title}</h2>
          <p className="text-muted-foreground">{bio}</p>
        </div>
        <div className="relative grid gap-2.5">
          <Button asChild className={BUTTON}>
            <a href={`mailto:${email}`}>
              <Mail aria-hidden="true" />
              Email me
            </a>
          </Button>
          <p className="font-mono text-[14px] break-all text-muted-foreground select-all">
            {email}
          </p>
        </div>
      </div>
    </div>
  );
}
