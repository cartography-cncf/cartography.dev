export interface Vendor {
  name: string;
  logo: { src: string; width: number; height: number };
  description: string;
  website: string;
}

/**
 * Companies on the commercial support page and the home page.
 *
 * CNCF rules: both pages show every vendor, in alphabetical order, with equal treatment.
 * Descriptions are short and plainly stated: no marketing copy.
 */
export const vendors: Vendor[] = [
  {
    name: "Subimage",
    logo: { src: "/images/subimage-logo.svg", width: 256, height: 54 },
    description:
      "Subimage is a managed Cartography service and cloud security platform, started by Cartography's creators.",
    website: "https://subimage.io",
  },
];
