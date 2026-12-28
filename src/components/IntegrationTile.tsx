import type { CSSProperties } from "react";
import { integrationDocsUrl, type Integration } from "@/lib/integrations";
import { SiteLink } from "./SiteLink";

export function IntegrationIcon({ integration, size }: { integration: Integration; size: number }) {
  if (!integration.hasIcon) {
    return (
      <span
        aria-hidden
        className="flex shrink-0 items-center justify-center rounded-md border-2 border-current font-display font-extrabold leading-none"
        style={{ width: size, height: size, fontSize: size * 0.6 }}
      >
        {integration.name[0].toUpperCase()}
      </span>
    );
  }
  return (
    <span
      aria-hidden
      className="icon-mask block shrink-0"
      style={
        { width: size, height: size, "--icon": `url(/images/integrations/${integration.id}.svg)` } as CSSProperties
      }
    />
  );
}

/** Icon and name in a row, linked to the module's docs. */
export function IntegrationLink({ integration }: { integration: Integration }) {
  return (
    <SiteLink
      href={integrationDocsUrl(integration.id)}
      className="flex items-center gap-3.5 rounded-xl border-2 border-rule bg-surface px-4 py-3.5 font-medium transition-colors hover:border-outline hover:bg-land"
    >
      <IntegrationIcon integration={integration} size={26} />
      {integration.name}
    </SiteLink>
  );
}
