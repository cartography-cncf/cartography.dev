"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { SiteNav } from "@/ui/components/SiteNav";

function CommercialSupport() {
  // Guidance: descriptions here should be short and plainly stated. No marketing speak.
  const [vendorCards, setVendorCards] = useState([
    {
      image: "/images/subimage-logo.svg",
      description: "Subimage is a managed Cartography service and cloud security platform, started by Cartography's creators.",
      website: "https://subimage.io"
    }
  ]);

  useEffect(() => {
    // Randomize the order of vendor cards
    const shuffledCards = [...vendorCards].sort(() => Math.random() - 0.5);
    setVendorCards(shuffledCards);
  }, []); // Empty dependency array means this runs once on mount

  return (
    <div className="container max-w-none flex w-full flex-col items-center gap-6 bg-default-background">
      <SiteNav currentPage="Commercial support" />
      <div className="flex flex-col items-start gap-6">
        <div className="flex flex-col flex-wrap items-start justify-center gap-6 bg-default-background px-6 py-12">
          <h1 className="text-heading-1 font-heading-1 text-default-font">
            Cartography commercial support
          </h1>
          <span className="text-body font-body text-default-font">
            Cartography is free, open source, and maintained in the open. These companies offer commercial support for Cartography or products built on it.
          </span>
          <span className="text-body font-body text-default-font">
            This list is ordered randomly on each page load. Cartography follows the <a href="https://contribute.cncf.io/maintainers/community/vendor-neutrality/" className="content-link">CNCF vendor neutrality policy</a>.
          </span>
          <div className="flex flex-col items-center justify-center gap-6">
            {vendorCards.map((card, index) => (
              <a 
                key={index} 
                href={card.website}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full max-w-[768px] flex-wrap items-center gap-4 rounded-lg bg-neutral-50 px-4 py-3 shadow-lg transition-all hover:shadow-xl hover:bg-neutral-100 mobile:rounded-lg mobile:bg-neutral-50"
              >
                <div className="flex grow shrink-0 basis-0 items-center gap-4">
                  <Image
                    src={card.image}
                    alt={card.description}
                    width={160}
                    height={160}
                    className="h-40 w-40 flex-none object-contain"
                  />
                  <span className="grow shrink-0 basis-0 text-body font-body text-subtext-color">
                    {card.description}
                  </span>
                </div>
              </a>
            ))}
          </div>
          <h2 className="text-heading-2 font-heading-2 text-default-font">
            Listing criteria
          </h2>
          <span className="text-body font-body text-default-font">
            To be listed, a vendor must:
          </span>
          <ol className="list-decimal pl-6 flex flex-col gap-2 text-body font-body text-default-font max-w-[768px]">
            <li>Publicly document, on its website or in its product docs, that its offering uses or supports Cartography.</li>
            <li>Offer support, services, or a product where Cartography is a meaningful part of what customers get.</li>
            <li>Name a contact for Cartography-related issues and work with the upstream project in good faith to report bugs and, where appropriate, contribute fixes or improvements.</li>
          </ol>
          <span className="text-body font-body text-default-font max-w-[768px]">
            To be listed, open a pull request that adds your company to <a href="https://github.com/cartography-cncf/cartography.dev/blob/main/src/app/commercial-support/page.tsx" className="content-link">this page</a> and to the <a href="https://github.com/cartography-cncf/cartography#commercial-support" className="content-link">README</a>. Maintainers review each listing against these criteria. A listing may be removed if the vendor no longer meets them.
          </span>
        </div>
      </div>
    </div>
  );
}

export default CommercialSupport;
