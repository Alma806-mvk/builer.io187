import React, { useState } from "react";
import {
  SparklesIcon,
  ColumnsIcon,
  SearchCircleIcon,
  PlayCircleIcon,
  PhotoIcon,
  CompassIcon,
  CalendarDaysIcon,
  TrendingUpIcon,
  ListChecksIcon,
  GlobeAltIcon,
  MenuIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "./IconComponents";

type ActiveTab =
  | "generator"
  | "canvas"
  | "channelAnalysis"
  | "history"
  | "search"
  | "strategy"
  | "calendar"
  | "trends"
  | "youtubeStats"
  | "thumbnailMaker"
  | "studioHub";

interface SidebarNavigationProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  user: any;
  onSignInRequired?: () => void;
  onExpandedChange?: (expanded: boolean) => void;
  tabStates?: Record<ActiveTab, {
    inputs?: any;
    outputs?: any;
    loading?: boolean;
    error?: string | null;
    lastUpdated?: Date;
  }>;
}

interface NavigationItem {
  id: ActiveTab;
  label: string;
  icon: React.ReactNode;
  requiresAuth: boolean;
  group: "create" | "intelligence" | "planning";
}

export const SidebarNavigation: React.FC<SidebarNavigationProps> = ({
  activeTab,
  setActiveTab,
  user,
  onSignInRequired,
  onExpandedChange,
  tabStates,
}) => {
  const [isExpanded, setIsExpanded] = useState(true);

  const handleToggleExpanded = () => {
    const newExpanded = !isExpanded;
    setIsExpanded(newExpanded);
    onExpandedChange?.(newExpanded);
  };

  const navigationItems: NavigationItem[] = [
    // CREATE
    {
      id: "studioHub",
      label: "Studio Hub",
      icon: (
        <img
          src="https://cdn.builder.io/api/v1/image/assets%2F7ce3162cbcfc49969a45b18cdf9e65df%2F8270456dbf6940889e766096f9b4bace?format=webp&width=800"
          alt="Studio Hub"
          className="w-5 h-5 object-contain transition-all duration-200"
          style={{ filter: "brightness(0) saturate(100%) invert(100%)" }}
        />
      ),
      requiresAuth: false,
      group: "create",
    },
    {
      id: "generator",
      label: "Generator",
      // Original icon: src="/icons/generator.webp"
      icon: (
        <img
          src="https://cdn.builder.io/api/v1/image/assets%2F3826236a8bc54e99a4bbd5a6d8bf3154%2F7a760d5f75ad403fb58138c4df40fc7b?format=webp&width=800"
          alt="Generator"
          className="w-5 h-5 object-contain transition-all duration-200"
          style={{ filter: "brightness(0) saturate(100%) invert(100%)" }}
        />
      ),
      requiresAuth: false,
      group: "create",
    },
    {
      id: "canvas",
      label: "Canvas",
      icon: (
        <img
          src="/icons/canvas.webp"
          alt="Canvas"
          className="w-5 h-5 object-contain transition-all duration-200"
          style={{ filter: "brightness(0) saturate(100%) invert(100%)" }}
        />
      ),
      requiresAuth: false,
      group: "create",
    },
    {
      id: "thumbnailMaker",
      label: "Thumbnails",
      icon: (
        <img
          src="https://cdn.builder.io/api/v1/image/assets%2F7596b7a788784610b183dcb71e5336ce%2F738c5f28f1604c7d8af5ee24b98fa61b?format=webp&width=800"
          alt="Thumbnails"
          className="w-5 h-5 object-contain transition-all duration-200"
          style={{ filter: "brightness(0) saturate(100%) invert(100%)" }}
        />
        // Original icon:
        // <img
        //   src="/icons/thumbnails.webp"
        //   alt="Thumbnails"
        //   className="w-5 h-5 object-contain transition-all duration-200"
        //   style={{ filter: "brightness(0) saturate(100%) invert(100%)" }}
        // />
      ),
      requiresAuth: false,
      group: "create",
    },
    // INTELLIGENCE
    {
      id: "trends",
      label: "Trends",
      icon: (
        <img
          src="/icons/trends.webp"
          alt="Trends"
          className="w-5 h-5 object-contain transition-all duration-200"
          style={{ filter: "brightness(0) saturate(100%) invert(100%)" }}
        />
      ),
      requiresAuth: false,
      group: "intelligence",
    },
    {
      id: "channelAnalysis",
      label: "YT Analysis",
      icon: (
        <img
          src="https://cdn.builder.io/api/v1/image/assets%2F7596b7a788784610b183dcb71e5336ce%2F909018b0ffc94801a4547c3f975ae6ee?format=webp&width=800"
          alt="YT Analysis"
          className="w-5 h-5 object-contain transition-all duration-200"
          style={{ filter: "brightness(0) saturate(100%) invert(100%)" }}
        />
        // Original icon:
        // <img
        //   src="https://cdn.builder.io/api/v1/image/assets%2F3826236a8bc54e99a4bbd5a6d8bf3154%2F96ff2b93d1f745a2b9dd063dafc91485?format=webp&width=800"
        //   alt="YT Analysis"
        //   className="w-5 h-5 object-contain transition-all duration-200"
        //   style={{ filter: "brightness(0) saturate(100%) invert(100%)" }}
        // />
      ),
      requiresAuth: false,
      group: "intelligence",
    },
    {
      id: "strategy",
      label: "Strategy",
      icon: (
        <img
          src="/icons/strategy.webp"
          alt="Strategy"
          className="w-5 h-5 object-contain transition-all duration-200"
          style={{ filter: "brightness(0) saturate(100%) invert(100%)" }}
        />
      ),
      requiresAuth: false,
      group: "intelligence",
    },
    // PLANNING
    {
      id: "calendar",
      label: "Calendar",
      icon: (
        <img
          src="/icons/calendar.webp"
          alt="Calendar"
          className="w-5 h-5 object-contain transition-all duration-200"
          style={{ filter: "brightness(0) saturate(100%) invert(100%)" }}
        />
      ),
      requiresAuth: false,
      group: "planning",
    },
    {
      id: "history",
      label: "History",
      icon: (
        <img
          src="https://cdn.builder.io/api/v1/image/assets%2F7596b7a788784610b183dcb71e5336ce%2Fd6a6d4c01c7c4f1da5cfd149a5071c89?format=webp&width=800"
          alt="History"
          className="w-5 h-5 object-contain transition-all duration-200"
          style={{ filter: "brightness(0) saturate(100%) invert(100%)" }}
        />
        // Original icon:
        // <img
        //   src="/icons/history.webp"
        //   alt="History"
        //   className="w-5 h-5 object-contain transition-all duration-200"
        //   style={{ filter: "brightness(0) saturate(100%) invert(100%)" }}
        // />
      ),
      requiresAuth: false,
      group: "planning",
    },
    {
      id: "youtubeStats",
      label: "YT Stats",
      icon: (
        <img
          src="https://cdn.builder.io/api/v1/image/assets%2F3826236a8bc54e99a4bbd5a6d8bf3154%2Faace89e760874ac7b59448fd3df00ce9?format=webp&width=800"
          alt="YT Stats"
          className="w-5 h-5 object-contain transition-all duration-200"
          style={{ filter: "brightness(0) saturate(100%) invert(100%)" }}
        />
      ),
      requiresAuth: false,
      group: "planning",
    },
    // HIDDEN: Web Search tab - See WEB_SEARCH_RESTORATION_GUIDE.md for re-enabling instructions
    // {
    //   id: "search",
    //   label: "Web Search",
    //   icon: (
    //     <img
    //       src="/public/icons/web-search.webp"
    //       alt="Web Search"
    //       className="w-5 h-5 object-contain transition-all duration-200"
    //       style={{ filter: "brightness(0) saturate(100%) invert(100%)" }}
    //     />
    //   ),
    //   requiresAuth: false,
    //   group: "planning",
    // },
  ];

  const groupedItems = {
    create: navigationItems.filter((item) => item.group === "create"),
    intelligence: navigationItems.filter((item) => item.group === "intelligence"),
    planning: navigationItems.filter((item) => item.group === "planning"),
  };

  const handleTabClick = (tabId: ActiveTab, requiresAuth: boolean) => {
    if (requiresAuth && !user && onSignInRequired) {
      onSignInRequired();
      return;
    }
    setActiveTab(tabId);
  };

  const GroupHeader: React.FC<{ title: string }> = ({ title }) => (
    <div className={`px-3 py-2 ${isExpanded ? 'block' : 'hidden'}`}>
      <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
        {title}
      </h3>
    </div>
  );

  const NavigationGroup: React.FC<{ 
    title: string; 
    items: NavigationItem[];
    showDivider?: boolean;
  }> = ({ title, items, showDivider = true }) => (
    <div className="mb-1">
      <GroupHeader title={title} />
      <div className="space-y-1 px-2">
        {items.map((item) => (
          <button
            key={item.id}
            onClick={() => handleTabClick(item.id, item.requiresAuth)}
            data-tab={item.id}
            data-tour={`${item.id}-tab`}
            className={`
              w-full 
              flex 
              items-center 
              ${isExpanded ? 'px-3 py-2.5' : 'px-3 py-3 justify-center'} 
              rounded-lg 
              transition-all 
              duration-200 
              group
              relative
              ${
                activeTab === item.id
                  ? "bg-gradient-to-r from-sky-600/20 to-blue-600/20 text-sky-300 shadow-lg border border-sky-500/30"
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/60"
              }
            `}
            title={!isExpanded ? item.label : undefined}
          >
            {activeTab === item.id && (
              <div className="absolute left-0 w-1 h-8 bg-gradient-to-b from-sky-400 to-blue-500 rounded-r-full" />
            )}
            <div className={`flex-shrink-0 ${activeTab === item.id ? 'text-sky-300' : 'text-slate-400 group-hover:text-slate-200'} transition-colors`}>
              {item.icon}
            </div>
            {isExpanded && (
              <>
                <span className="ml-3 font-medium text-sm truncate">
                  {item.label}
                </span>
                <div className="ml-auto flex items-center space-x-1">
                  {/* Saved state indicator */}
                  {tabStates?.[item.id]?.outputs && (
                    <div
                      className="w-2 h-2 bg-green-400 rounded-full"
                      title={`Saved data from ${tabStates[item.id]?.lastUpdated?.toLocaleTimeString() || 'recent session'}`}
                    />
                  )}
                  {/* Loading indicator */}
                  {tabStates?.[item.id]?.loading && (
                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" />
                  )}
                  {/* Auth required indicator */}
                  {item.requiresAuth && !user && (
                    <div className="w-2 h-2 bg-amber-400 rounded-full animate-pulse" />
                  )}
                </div>
              </>
            )}
          </button>
        ))}
      </div>
      {showDivider && <div className="my-4 mx-4 border-t border-slate-700/50" />}
    </div>
  );

  return (
    <>

      {/* Sidebar */}
      <div
        className={`
          ${isExpanded ? 'w-64' : 'w-16'}
          min-h-screen
          bg-slate-900/95
          backdrop-blur-sm
          border-r
          border-slate-700/50
          transition-all
          duration-300
          ease-in-out
          shadow-2xl
          flex-shrink-0
          fixed
          top-0
          left-0
          z-50
          block
        `}
      >
        {/* Header */}
        <div className="p-3 border-b border-slate-700/50">
          {/* Toggle Button - Positioned below fixed header */}
          <div className="flex justify-end mt-24">
            <button
              onClick={handleToggleExpanded}
              className="group flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br from-slate-800/90 to-slate-700/90 hover:from-slate-700 hover:to-slate-600 text-slate-300 hover:text-white border border-slate-600/40 hover:border-sky-400/50 transition-all duration-300 shadow-xl hover:shadow-2xl backdrop-blur-md hover:scale-105 active:scale-95"
              title={isExpanded ? "Collapse sidebar" : "Expand sidebar"}
            >
              <div className="transition-transform duration-200 group-hover:scale-110">
                {isExpanded ? (
                  <ChevronLeftIcon className="h-5 w-5" />
                ) : (
                  <ChevronRightIcon className="h-5 w-5" />
                )}
              </div>
            </button>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex-1 py-2 overflow-y-auto">
          <NavigationGroup title="CREATE" items={groupedItems.create} />
          <NavigationGroup title="INTELLIGENCE" items={groupedItems.intelligence} />
          <NavigationGroup title="PLANNING" items={groupedItems.planning} showDivider={false} />
        </div>
      </div>
    </>
  );
};

export default SidebarNavigation;
