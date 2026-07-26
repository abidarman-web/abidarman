import React from 'react';
import { AdConfig } from '../types';
import { ExternalLink, Info } from 'lucide-react';

interface AdUnitProps {
  placement: 'sidebar' | 'between_lists' | 'below_desc' | 'footer';
  adConfig: AdConfig;
  className?: string;
}

export const AdUnit: React.FC<AdUnitProps> = ({ placement, adConfig, className = '' }) => {
  if (!adConfig.enabled) return null;

  const labels = {
    sidebar: 'Sponsored Partner',
    between_lists: 'Featured Partner Banner',
    below_desc: 'Advertisement',
    footer: 'MegaPlay Network Ad',
  };

  return (
    <div className={`relative overflow-hidden rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-100/60 dark:bg-stone-900/60 p-3 text-xs transition-all ${className}`}>
      <div className="flex items-center justify-between mb-2 text-[10px] font-semibold text-stone-400 dark:text-stone-500 uppercase tracking-wider">
        <span className="flex items-center gap-1">
          <Info className="w-3 h-3 text-orange-500" />
          {labels[placement]}
        </span>
        <span className="px-1.5 py-0.5 rounded bg-stone-200 dark:bg-stone-800 text-[9px]">Google AdSense</span>
      </div>

      {adConfig.showDemoPlaceholders ? (
        <div className="flex flex-col items-center justify-center py-4 px-3 rounded-lg border border-dashed border-stone-300 dark:border-stone-700 bg-white/40 dark:bg-stone-800/40 text-center space-y-1">
          <span className="font-semibold text-stone-700 dark:text-stone-300 text-xs">
            Unobtrusive Ad Placement ({placement.replace('_', ' ')})
          </span>
          <p className="text-[11px] text-stone-500 dark:text-stone-400">
            Client ID: <code className="font-mono text-orange-600 dark:text-orange-400">{adConfig.pubId}</code>
          </p>
          <a
            href="https://adsense.google.com"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-[10px] font-medium text-orange-600 dark:text-orange-400 hover:underline pt-1"
          >
            AdSense Policy Compliant • Non-disruptive placement <ExternalLink className="w-2.5 h-2.5" />
          </a>
        </div>
      ) : (
        /* Real Google AdSense Script Container */
        <div className="min-h-[90px] flex items-center justify-center">
          <ins
            className="adsbygoogle"
            style={{ display: 'block', width: '100%' }}
            data-ad-client={adConfig.pubId}
            data-ad-slot={
              placement === 'sidebar'
                ? adConfig.slotSidebar
                : placement === 'between_lists'
                ? adConfig.slotBetweenLists
                : placement === 'below_desc'
                ? adConfig.slotBelowDesc
                : adConfig.slotFooter
            }
            data-ad-format="auto"
            data-full-width-responsive="true"
          />
        </div>
      )}
    </div>
  );
};
