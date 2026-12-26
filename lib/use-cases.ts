export interface UseCaseQuery {
  question: string;
  cypher: string;
  note: string;
}

export interface UseCase {
  slug: string;
  name: string;
  /** Page <title>, without the site name. */
  title: string;
  description: string;
  headline: string;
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
    headline: "An asset inventory that knows how things connect",
    intro:
      "A list of assets tells you what exists. Cartography also records what each asset belongs to, talks to, and depends on, so the inventory can answer the next question too.",
    summary: "List every asset across your clouds and SaaS tools, along with its account, tags, and neighbors.",
    path: ["Account", "Network", "Database", "Tag"],
    points: [
      {
        title: "One place to look",
        body: "Clouds, clusters, code hosts, identity providers, and devices land in one Neo4j database that you run.",
      },
      {
        title: "Fresh on every sync",
        body: "Each sync updates what changed and removes what is gone, so deleted assets don't linger.",
      },
      {
        title: "The same words everywhere",
        body: "Shared labels such as Container, Image, and UserAccount let one query cover many providers.",
      },
    ],
    queries: [
      {
        question: "Which RDS databases aren't encrypted?",
        cypher: `MATCH (a:AWSAccount)-[:RESOURCE]->(db:AWSRDSInstance)
WHERE db.storage_encrypted = false
RETURN a.name, db.id`,
        note: "Every AWS asset links to its account through RESOURCE, so results come back with the account attached.",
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
          "No. Cartography reads provider APIs with read-only credentials that you supply, and writes the results to your Neo4j database.",
      },
      {
        question: "How often should I sync?",
        answer:
          "Cartography runs as a command, so you choose. Many teams run it on a schedule, such as every few hours.",
      },
    ],
  },
  {
    slug: "attack-path-analysis",
    name: "Attack path analysis",
    title: "Open source attack path analysis",
    description:
      "Trace attack paths from the internet to your data with Cartography, an open source security graph. Query exposure, identity, and permissions across clouds with Cypher.",
    headline: "Find the route before someone else does",
    intro:
      "Attackers move along relationships: an open port, a role, a bucket. Cartography stores those relationships as a graph, so you can follow the same route with a query.",
    summary: "Follow the route from an open port or a stolen login to the data behind it.",
    path: ["Internet", "Security group", "Instance", "Role"],
    points: [
      {
        title: "Exposure, worked out",
        body: "Cartography marks compute that the internet can reach, based on security groups, load balancers, and public addresses.",
      },
      {
        title: "Identity across systems",
        body: "Follow a person from Okta through AWS IAM Identity Center to each role they can use.",
      },
      {
        title: "Permissions as edges",
        body: "Evaluated permissions become relationships such as CAN_READ, so access is a step in the path.",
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
        note: "Returns the full path, so you can see the exact rule to change.",
      },
      {
        question: "Which people can read which buckets?",
        cypher: `MATCH path =
  (:OktaUser)-[:CAN_ASSUME_IDENTITY]->(:AWSSSOUser)
  <-[:ALLOWED_BY]-(:AWSRole)
  -[:CAN_READ]->(:AWSS3Bucket)
RETURN path LIMIT 50`,
        note: "Crosses three systems in one query: the identity provider, IAM Identity Center, and S3.",
      },
    ],
    integrations: ["aws", "azure", "gcp", "okta", "microsoft", "kubernetes", "tailscale", "cloudflare"],
    faq: [
      {
        question: "What is an attack path?",
        answer:
          "An attack path is a chain of steps that leads from a starting point, such as an internet-facing server, to something valuable, such as customer data. Each step uses a relationship that already exists in your environment.",
      },
      {
        question: "Why use a graph database for attack paths?",
        answer:
          "Paths have an unknown number of steps across different kinds of assets. Graph databases follow relationships directly, so a multi-step question stays one short query.",
      },
    ],
  },
  {
    slug: "cloud-security-posture",
    name: "Cloud security posture",
    title: "Open source CSPM with a security graph",
    description:
      "Run CIS, SOC 2, ISO 27001, and NIST AI RMF checks against your own infrastructure graph with Cartography, open source software for cloud security posture management.",
    headline: "Posture checks you can read, run, and change",
    intro:
      "Cartography ships with rules that query the graph for risky configuration. Every rule is a Cypher query in the open source repository, so you can see what it checks and why it fired.",
    summary: "Run CIS, SOC 2, and ISO 27001 checks against the graph from your terminal.",
    path: ["Framework", "Rule", "Query", "Finding"],
    points: [
      {
        title: "Mapped to frameworks",
        body: "Rules reference CIS benchmarks, SOC 2, ISO/IEC 27001, the DISA Okta STIG, and the NIST AI RMF.",
      },
      {
        title: "Across providers",
        body: "One rule for public object storage covers AWS, Google Cloud, Azure, and Scaleway.",
      },
      {
        title: "Easy to script",
        body: "Rules run from the command line, so they fit into cron jobs and CI.",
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
      body: "Run one rule, one framework, or everything. Use cartography-rules list to see what is available.",
    },
    faq: [
      {
        question: "Is Cartography a CSPM?",
        answer:
          "Cartography covers the core of cloud security posture management: it inventories cloud resources and checks their configuration against rules. It is a tool that you run and query yourself, not a hosted console.",
      },
      {
        question: "Can I write my own rules?",
        answer:
          "Yes. A rule is a Cypher query with a name, a description, and framework references. Add it to your own copy, or contribute it to the project.",
      },
    ],
  },
  {
    slug: "vulnerability-management",
    name: "Vulnerability management",
    title: "Open source vulnerability management with a graph",
    description:
      "Connect CVEs from Trivy, Docker Scout, Semgrep, and other scanners to the containers that run them and the repositories that built them with Cartography.",
    headline: "Fix the vulnerabilities that are running",
    intro:
      "Scanners report on images and packages. Cartography connects those findings to the containers in production and the repository that built them, so you know what to fix first and who can fix it.",
    summary: "Trace a CVE to the containers that run it and the repository that can fix it.",
    path: ["CVE", "Package", "Image", "Container"],
    points: [
      {
        title: "Running, not theoretical",
        body: "Follow a CVE to the image, then to the containers running that image right now.",
      },
      {
        title: "Known exploitation",
        body: "CVE metadata adds the CISA KEV catalog and more, so you can start with what attackers already use.",
      },
      {
        title: "Back to the source",
        body: "Image provenance links a container to its repository, and the repository to the people who can change it.",
      },
    ],
    queries: [
      {
        question: "Which running containers have a known-exploited CVE?",
        cypher: `MATCH (m:CVEMetadata {is_kev: true})-[:ENRICHES]->(cve:CVE)
MATCH (cve)-[:AFFECTS]->(:PackageVersion)
  -[:DEPLOYED]->(:Image)<-[:RESOLVED_IMAGE]-(c:Container)
RETURN DISTINCT m.id, c.id`,
        note: "Works across Kubernetes, ECS, and other container platforms, because Container and Image are shared labels.",
      },
      {
        question: "Which repository do I open the fix in?",
        cypher: `MATCH (c:Container)-[:RESOLVED_IMAGE]->(img:Image)
  -[:PACKAGED_FROM]->(repo:GitHubRepository)
RETURN c.id, repo.name`,
        note: "Connects a container to its repository through image provenance.",
      },
    ],
    integrations: ["trivy", "docker_scout", "semgrep", "syft", "github", "gitlab", "kubernetes", "aws"],
    faq: [
      {
        question: "Does Cartography scan for vulnerabilities?",
        answer:
          "No. Cartography reads results from scanners such as Trivy, Docker Scout, Amazon Inspector, and Semgrep, and connects them to the rest of your infrastructure.",
      },
      {
        question: "Can I use more than one scanner?",
        answer: "Yes. Findings from each scanner share the CVE label, so one query covers all of them.",
      },
    ],
  },
];

export function getUseCase(slug: string): UseCase | undefined {
  return useCases.find((useCase) => useCase.slug === slug);
}
