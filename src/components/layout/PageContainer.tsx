import type { ReactNode } from "react";

interface PageContainerProps {
  children: ReactNode;
  className?: string;
}

export function PageContainer({ children, className }: PageContainerProps) {
  return (
    <main className={`flex-1 overflow-hidden p-4 flex flex-col bg-[#242933] ${className ?? ""}`}>
      <div className="bg-[#3B4252] border border-[#4C566A] rounded-2xl flex-1 overflow-auto flex flex-col p-5">
        {children}
      </div>
    </main>
  );
}
