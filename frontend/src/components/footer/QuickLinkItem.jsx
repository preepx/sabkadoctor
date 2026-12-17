import React from 'react';
import { ArrowUpRight } from 'lucide-react';

/**
 * Reusable pill-card link item for the Footer Quick Links column.
 */
export default function QuickLinkItem({ title, href, iconSrc }) {
  return (
    <a
      href={href}
      className="bg-white rounded-[10px] border border-[#E2ECF5] shadow-[0_2px_8px_rgba(15,23,42,0.03)] hover:border-[#2E62DF]/40 hover:shadow-sm px-3.5 py-2.5 flex items-center justify-between gap-3 transition-all group"
    >
      <span className="flex items-center gap-3 min-w-0">
        <span className="w-6 h-6 rounded-full bg-[#EDF3FD] flex items-center justify-center shrink-0">
          <img src={iconSrc} alt="" className="w-3.5 h-3.5 object-contain" />
        </span>
        <span className="text-[13px] font-medium text-[#0A1D37] group-hover:text-[#1D5FD6] truncate transition-colors">
          {title}
        </span>
      </span>

      <ArrowUpRight className="w-3.5 h-3.5 text-[#1D5FD6] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </a>
  );
}
