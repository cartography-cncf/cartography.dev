export interface UseCaseQuery {
  question: string;
  cypher: string;
  note?: string;
}

export interface UseCase {
  slug: string;
  name: string;
  /** Page <title>, without the site name. */
  title: string;
  description: string;
  intro: string;
  /** One line for cards and lists. */
  summary: string;
  /** The graph path that sums up the use case, in plain words. */
  path: string[];
  points: { title: string; body: string }[];
  queries: UseCaseQuery[];
  /** Module ids from lib/integrations. */
  integrations: string[];
  rule?: { command: string; body: string };
  faq: { question: string; answer: string }[];
}

export const useCases: UseCase[] = [
  {
    slug: "cloud-asset-inventory",
    name: "Cloud asset inventory",
    title: "Open source cloud asset inventory",
    description:
      "Build a cloud asset inventory across AWS, Azure, Google Cloud, Kubernetes, and SaaS with Cartography, an open source CNCF project. Query every asset and its relationships.",
    intro:
      "Cartography records each asset with its account, its network, and the identities that can use it.",
    summary: "List every asset across your clouds and SaaS tools.",
    path: ["Account", "Network", "Database", "Tag"],
    points: [
      {
        title: "One place to look",
        body: "Clouds, clusters, code, identities, and devices share one Neo4j database.",
      },
      {
        title: "Fresh on every sync",
        body: "Each sync updates what changed and removes what is gone.",
      },
      {
        title: "Shared labels",
        body: "Labels such as Container, Image, and UserAccount work across providers.",
      },
    ],
    queries: [
      {
        question: "Which RDS databases aren't encrypted?",
        cypher: `MATCH (a:AWSAccount)-[:RESOURCE]->(db:AWSRDSInstance)
WHERE db.storage_encrypted = false
RETURN a.name, db.id`,
      },
      {
        question: "Which repositories use this package?",
        cypher: `MATCH (r:GitHubRepository)-[:REQUIRES]->(d:Dependency)
WHERE d.name = "chalk"
RETURN r.name, d.version`,
        note: "Useful on the morning a popular package turns out to be compromised.",
      },
    ],
    integrations: ["aws", "azure", "gcp", "kubernetes", "github", "okta", "cloudflare", "jamf"],
    faq: [
      {
        question: "Does Cartography need agents on my hosts?",
        answer:
          "No. Cartography reads provider APIs with read-only credentials that you supply.",
      },
      {
        question: "How often should I sync?",
        answer:
          "It's up to you. Many teams sync every few hours.",
      },
    ],
  },
  {
    slug: "attack-path-analysis",
    name: "Attack path analysis",
    title: "Open source attack path analysis",
    description:
      "Trace attack paths from the internet to your data with Cartography, an open source security graph. Query exposure, identity, and permissions across clouds with Cypher.",
    intro:
      "An open port leads to an instance, the instance has a role, and the role can read a bucket. Cartography stores every link in that chain.",
    summary: "Follow the route from an open port or a stolen login to the data behind it.",
    path: ["Internet", "Security group", "Instance", "Role"],
    points: [
      {
        title: "Internet exposure",
        body: "Find compute that the internet can reach through security groups, load balancers, and public addresses.",
      },
      {
        title: "Identity across systems",
        body: "Follow a person from Okta to each AWS role they can use.",
      },
      {
        title: "Permissions as edges",
        body: "Cartography evaluates permissions and stores them as relationships such as CAN_READ.",
      },
    ],
    queries: [
      {
        question: "Which instances can the internet reach, and through which rule?",
        cypher: `MATCH path =
  (:AWSIpRange {id: "0.0.0.0/0"})
  -[:MEMBER_OF_IP_RULE]->(:AWSIpPermissionInbound)
  -[:MEMBER_OF_EC2_SECURITY_GROUP]->(sg:AWSEC2SecurityGroup)
  <-[:MEMBER_OF_EC2_SECURITY_GROUP]-(i:AWSEC2Instance)
WHERE i.exposed_internet = true
RETURN path`,
      },
      {
        question: "Which people can read which buckets?",
        cypher: `MATCH path =
  (:OktaUser)-[:CAN_ASSUME_IDENTITY]->(:AWSSSOUser)
  <-[:ALLOWED_BY]-(:AWSRole)
  -[:CAN_READ]->(:AWSS3Bucket)
RETURN path LIMIT 50`,
      },
    ],
    integrations: ["aws", "azure", "gcp", "okta", "microsoft", "kubernetes", "tailscale", "cloudflare"],
    faq: [
      {
        question: "What is an attack path?",
        answer:
          "An attack path is a chain of steps from a starting point, such as an internet-facing server, to something valuable, such as customer data.",
      },
      {
        question: "Why use a graph database for attack paths?",
        answer:
          "Graph databases follow relationships directly, so a question with many steps stays one short query.",
      },
    ],
  },
  {
    slug: "cloud-security-posture",
    name: "Cloud security posture",
    title: "Open source CSPM with a security graph",
    description:
      "Run CIS, SOC 2, ISO 27001, and NIST AI RMF checks against your own infrastructure graph with Cartography, open source software for cloud security posture management.",
    intro:
      "Built-in rules find risky configuration. Each one is a Cypher query that you can read.",
    summary: "Run CIS, SOC 2, and ISO 27001 checks against the graph from your terminal.",
    path: ["Framework", "Rule", "Query", "Finding"],
    points: [
      {
        title: "Mapped to frameworks",
        body: "Rules cover CIS, SOC 2, ISO/IEC 27001, the DISA Okta STIG, and the NIST AI RMF.",
      },
      {
        title: "Across providers",
        body: "The public object storage rule covers AWS, Google Cloud, Azure, and Scaleway.",
      },
      {
        title: "Easy to script",
        body: "Run rules from the command line, a cron job, or CI.",
      },
    ],
    queries: [
      {
        question: "Which S3 buckets allow anonymous access?",
        cypher: `MATCH (a:AWSAccount)-[:RESOURCE]->(b:AWSS3Bucket)
WHERE b.anonymous_access = true
RETURN a.name, b.name`,
        note: "The object_storage_public rule asks the same question of every supported cloud.",
      },
    ],
    integrations: ["aws", "azure", "gcp", "kubernetes", "googleworkspace", "okta", "github", "scaleway"],
    rule: {
      command: "cartography-rules run object_storage_public",
      body: "Run one rule, one framework, or everything.",
    },
    faq: [
      {
        question: "Is Cartography a CSPM?",
        answer:
          "It covers the core of one: it inventories cloud resources and checks their configuration against rules. You run it yourself, and it has no hosted console.",
      },
      {
        question: "Can I write my own rules?",
        answer:
          "Yes. A rule is a Cypher query with a name, a description, and framework references.",
      },
    ],
  },
  {
    slug: "vulnerability-management",
    name: "Vulnerability management",
    title: "Open source vulnerability management with a graph",
    description:
      "Link findings from Trivy, Docker Scout, Semgrep, and other scanners to the images they affect, the containers that use them, and their source repositories.",
    intro:
      "Cartography connects scanner findings to the containers that use each image and the repository that built it.",
    summary: "Find the containers that use an affected image and the repository to fix.",
    path: ["CVE", "Package", "Image", "Container"],
    points: [
      {
        title: "Deployed images",
        body: "Follow a CVE to the image and the containers that ran it at the last sync.",
      },
      {
        title: "Known exploitation",
        body: "See which CVEs are in CISA's Known Exploited Vulnerabilities catalog.",
      },
      {
        title: "Back to the source",
        body: "Trace a container to its repository and the people who can change it.",
      },
    ],
    queries: [
      {
        question: "Which running containers have a known-exploited CVE?",
        cypher: `MATCH (m:CVEMetadata {is_kev: true})-[:ENRICHES]->(cve:CVE)
MATCH (cve)-[:AFFECTS]->(:PackageVersion)
  -[:DEPLOYED]->(:Image)<-[:RESOLVED_IMAGE]-(c:Container)
RETURN DISTINCT m.id, c.id`,
      },
      {
        question: "Which repository do I open the fix in?",
        cypher: `MATCH (c:Container)-[:RESOLVED_IMAGE]->(img:Image)
  -[:PACKAGED_FROM]->(repo:GitHubRepository)
RETURN c.id, repo.name`,
      },
    ],
    integrations: ["trivy", "docker_scout", "semgrep", "syft", "github", "gitlab", "kubernetes", "aws"],
    faq: [
      {
        question: "Does Cartography scan for vulnerabilities?",
        answer:
          "No. It reads results from scanners such as Trivy, Docker Scout, Amazon Inspector, and Semgrep.",
      },
      {
        question: "Can I use more than one scanner?",
        answer: "Yes. Findings share the CVE label, so one query covers every scanner.",
      },
    ],
  },
];

export function getUseCase(slug: string): UseCase | undefined {
  return useCases.find((useCase) => useCase.slug === slug);
}
