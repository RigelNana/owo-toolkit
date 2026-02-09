import { useState, lazy, Suspense } from "react";
import { Sidebar, PageContainer } from "@/components/layout";
import type { PageId } from "@/components/layout";

const SearchPage = lazy(() =>
  import("@/pages/SearchPage").then((m) => ({ default: m.SearchPage }))
);
const BatchDownloadPage = lazy(() =>
  import("@/pages/BatchDownloadPage").then((m) => ({ default: m.BatchDownloadPage }))
);
const SettingsPage = lazy(() =>
  import("@/pages/SettingsPage").then((m) => ({ default: m.SettingsPage }))
);

function PageFallback() {
  return (
    <div className="flex items-center justify-center flex-1 text-[#D8DEE9]">
      <div className="h-6 w-6 border-2 border-[#88C0D0] border-t-transparent rounded-full animate-spin" />
    </div>
  );
}

function App() {
  const [activePage, setActivePage] = useState<PageId>("search");

  return (
    <div className="flex h-screen overflow-hidden bg-[#242933]">
      <Sidebar activePage={activePage} onPageChange={setActivePage} />
      <PageContainer>
        <Suspense fallback={<PageFallback />}>
          {activePage === "search" && <SearchPage />}
          {activePage === "batch" && <BatchDownloadPage />}
          {activePage === "settings" && <SettingsPage />}
        </Suspense>
      </PageContainer>
    </div>
  );
}

export default App;
