import { Search, Download, Settings } from "lucide-react";
import { cn } from "@/lib/utils";

export type PageId = "search" | "batch" | "settings";

interface SidebarProps {
  activePage: PageId;
  onPageChange: (page: PageId) => void;
}

const navItems: { id: PageId; icon: typeof Search; label: string }[] = [
  { id: "search", icon: Search, label: "搜索" },
  { id: "batch", icon: Download, label: "批量下载" },
  { id: "settings", icon: Settings, label: "设置" },
];

export function Sidebar({ activePage, onPageChange }: SidebarProps) {
  return (
    <aside className="w-18 shrink-0 flex flex-col items-center py-4 gap-2 h-screen bg-[#2E3440] border-r border-[#3B4252] z-10">
      {/* Logo area */}
      <div className="flex items-center justify-center w-10 h-10 mb-4 rounded-xl bg-[#5E81AC]/20">
        <span className="text-lg font-bold text-[#88C0D0]">O</span>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col items-center gap-2 flex-1">
        {navItems.map((item) => {
          const isActive = activePage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onPageChange(item.id)}
              className={cn(
                "flex flex-col items-center justify-center w-12 h-12 rounded-xl",
                "transition-all duration-150 cursor-pointer",
                "hover:bg-[#434C5E]",
                isActive
                  ? "bg-[#5E81AC]/20 text-[#88C0D0]"
                  : "text-[#D8DEE9]"
              )}
              title={item.label}
            >
              <item.icon size={20} strokeWidth={isActive ? 2.2 : 1.8} />
              <span className="text-[10px] mt-1 leading-none">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
