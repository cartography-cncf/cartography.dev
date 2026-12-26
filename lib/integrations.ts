import fs from "fs";
import path from "path";
import { DOCS_URL } from "./site";

export interface Integration {
  /** Module directory in the Cartography docs. */
  id: string;
  name: string;
  hasIcon: boolean;
}

export interface IntegrationGroup {
  slug: string;
  title: string;
  description: string;
  integrations: Integration[];
}

const GROUPS: { slug: string; title: string; description: string; modules: Record<string, string> }[] = [
  {
    slug: "cloud",
    title: "Cloud and infrastructure",
    description: "Accounts, compute, storage, networks, databases, and the permissions between them.",
    modules: {
      aws: "AWS",
      azure: "Azure",
      cloudflare: "Cloudflare",
      digitalocean: "DigitalOcean",
      gcp: "Google Cloud",
      kubernetes: "Kubernetes",
      netlify: "Netlify",
      oci: "Oracle Cloud",
      railway: "Railway",
      scaleway: "Scaleway",
      spacelift: "Spacelift",
      tailscale: "Tailscale",
      vercel: "Vercel",
    },
  },
  {
    slug: "identity",
    title: "Identity and access",
    description: "Users, groups, applications, and who can sign in to what.",
    modules: {
      duo: "Duo",
      googleworkspace: "Google Workspace",
      jumpcloud: "JumpCloud",
      keycloak: "Keycloak",
      lastpass: "LastPass",
      microsoft: "Microsoft Entra and 365",
      okta: "Okta",
      onepassword: "1Password",
      workos: "WorkOS",
      zitadel: "Zitadel",
    },
  },
  {
    slug: "code",
    title: "Code and delivery",
    description: "Repositories, dependencies, pipelines, and the images they build.",
    modules: {
      bitbucket: "Bitbucket",
      circleci: "CircleCI",
      github: "GitHub",
      gitlab: "GitLab",
      oci_registry: "OCI registries",
    },
  },
  {
    slug: "vulnerabilities",
    title: "Security findings",
    description: "Vulnerabilities and findings, attached to the assets they affect.",
    modules: {
      aibom: "AIBOM",
      bbot: "BBOT",
      crowdstrike: "CrowdStrike",
      cve_metadata: "CVE metadata",
      docker_scout: "Docker Scout",
      huntress: "Huntress",
      orca: "Orca Security",
      semgrep: "Semgrep",
      sentinelone: "SentinelOne",
      sentra: "Sentra",
      socketdev: "Socket",
      subimage: "Subimage",
      sweet: "Sweet Security",
      syft: "Syft",
      tenable: "Tenable",
      trivy: "Trivy",
      trufflehog: "TruffleHog",
      ubuntu: "Ubuntu Security",
      wiz: "Wiz",
      zizmor: "zizmor",
    },
  },
  {
    slug: "ai",
    title: "AI platforms",
    description: "Models, agents, API keys, and the people who hold them.",
    modules: {
      anthropic: "Anthropic",
      baseten: "Baseten",
      devin: "Devin",
      fireworks: "Fireworks AI",
      langsmith: "LangSmith",
      modal: "Modal",
      openai: "OpenAI",
    },
  },
  {
    slug: "data",
    title: "Data and observability",
    description: "Warehouses, databases, pipelines, and monitoring.",
    modules: {
      airbyte: "Airbyte",
      databricks: "Databricks",
      datadog: "Datadog",
      fivetran: "Fivetran",
      hex: "Hex",
      neon: "Neon",
      sentry: "Sentry",
      snowflake: "Snowflake",
      supabase: "Supabase",
    },
  },
  {
    slug: "devices",
    title: "Devices",
    description: "Laptops, phones, servers, and who carries them.",
    modules: {
      bigfix: "BigFix",
      jamf: "Jamf",
      kandji: "Kandji",
      miradore: "Miradore",
      snipeit: "Snipe-IT",
    },
  },
  {
    slug: "saas",
    title: "Business and on-call tools",
    description: "People, tickets, chat, and who gets paged.",
    modules: {
      jira: "Jira",
      notion: "Notion",
      opsgenie: "Opsgenie",
      pagerduty: "PagerDuty",
      pylon: "Pylon",
      salesforce: "Salesforce",
      slack: "Slack",
      workday: "Workday",
      zendesk: "Zendesk",
      zoom: "Zoom",
    },
  },
];

const iconDirectory = path.join(process.cwd(), "public/images/integrations");

export const integrationGroups: IntegrationGroup[] = GROUPS.map(({ modules, ...group }) => ({
  ...group,
  integrations: Object.entries(modules)
    .map(([id, name]) => ({
      id,
      name,
      hasIcon: fs.existsSync(path.join(iconDirectory, `${id}.svg`)),
    }))
    .sort((a, b) => a.name.localeCompare(b.name, "en", { sensitivity: "base" })),
}));

const integrations = integrationGroups.flatMap((group) => group.integrations);

export const integrationCount = integrations.length;

export function getIntegrations(ids: string[]): Integration[] {
  return ids.map((id) => {
    const integration = integrations.find((candidate) => candidate.id === id);
    if (!integration) throw new Error(`Unknown integration: ${id}`);
    return integration;
  });
}

export function integrationDocsUrl(id: string): string {
  return `${DOCS_URL}modules/${id}/index.html`;
}
