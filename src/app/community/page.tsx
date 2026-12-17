"use client";

import React from "react";
import { SiteNav } from "@/ui/components/SiteNav";

function Community() {
  return (
    <div className="container max-w-none flex w-full flex-col items-center gap-6 bg-default-background">
      <SiteNav currentPage="Community" />
      <div className="flex flex-col items-start gap-6">
        <div className="flex flex-col flex-wrap items-start justify-center gap-6 bg-default-background px-6 py-12">
          <span className="text-heading-1 font-heading-1 text-default-font text-center">
            Cartography community
          </span>
          <div className="flex max-w-[768px] flex-col flex-wrap items-start justify-center gap-6">
            <span className="text-body font-body text-default-font">
              Cartography is a CNCF Sandbox project and makes decisions fully in the open.
            </span>
          </div>
          <div className="flex max-w-[768px] flex-col flex-wrap items-start justify-center gap-6">
            <span className="text-body font-body text-default-font">
              Information on our community - such as monthly Zoom meetings and
              how to join the Slack channel - is kept up to date on the <a href="https://github.com/cartography-cncf/cartography/?tab=readme-ov-file#community" className="content-link">GitHub readme</a>.
            </span>
          </div>
          <div className="flex max-w-[768px] flex-col flex-wrap items-start justify-center gap-6">
            <span className="text-body font-body text-default-font">
              Security issues: see <a href="https://github.com/cartography-cncf/cartography/blob/master/SECURITY.md" className="content-link">here</a>.
            </span>
          </div>
        </div>
        <div className="flex flex-col flex-wrap items-start justify-center gap-6 bg-default-background px-6 py-12">
          <span id="commercial-support" className="text-heading-2 font-heading-2 text-default-font">
            Commercial support
          </span>
          <span className="text-body font-body text-default-font">
            Companies that offer commercial support or products built on Cartography are listed on the <a href="/commercial-support" className="content-link">commercial support page</a>.
          </span>
        </div>
      </div>
    </div>
  );
}

export default Community; 