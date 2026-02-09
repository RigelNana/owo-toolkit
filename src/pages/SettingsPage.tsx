import { useEffect } from "react";
import { useSettingsStore } from "@/stores/settings-store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { MODE_OPTIONS, STATUS_OPTIONS } from "@/lib/constants";
import { FolderOpen, Save, Loader2 } from "lucide-react";

export function SettingsPage() {
  const {
    settings,
    isLoading,
    isSaving,
    error,
    load,
    save,
    setDownloadDir,
    setConcurrency,
    setDefaultMode,
    setDefaultStatus,
    pickDirectory,
  } = useSettingsStore();

  useEffect(() => {
    load();
  }, [load]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center flex-1">
        <Loader2 className="h-8 w-8 animate-spin text-[#88C0D0]" />
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full gap-6">
      <h1 className="text-lg font-semibold text-[#ECEFF4] animate-[page-enter_0.3s_ease-out]">设置</h1>

      <div className="flex flex-col gap-5 max-w-lg">
        {/* Download directory */}
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-[#ECEFF4]">
            下载目录
          </label>
          <div className="flex gap-2">
            <Input
              value={settings.downloadDir}
              onChange={(e) => setDownloadDir(e.target.value)}
              placeholder="选择下载目录..."
              className="flex-1"
              readOnly
            />
            <Button variant="outline" size="icon" onClick={pickDirectory}>
              <FolderOpen size={16} />
            </Button>
          </div>
          <p className="text-xs text-[#81A1C1]">
            .osz 文件将保存到此目录
          </p>
        </div>

        {/* Concurrency */}
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-[#ECEFF4]">
            并发下载数
          </label>
          <Select
            value={String(settings.concurrency)}
            onValueChange={(val) => setConcurrency(Number(val))}
          >
            <SelectTrigger className="w-[120px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {[1, 2, 3, 4, 5].map((n) => (
                <SelectItem key={n} value={String(n)}>
                  {n} 个
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <p className="text-xs text-[#81A1C1]">
            同时下载的最大任务数
          </p>
        </div>

        {/* Default mode */}
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-[#ECEFF4]">
            默认游戏模式
          </label>
          <Select
            value={String(settings.defaultMode)}
            onValueChange={(val) => setDefaultMode(Number(val))}
          >
            <SelectTrigger className="w-[160px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {MODE_OPTIONS.map((opt) => (
                <SelectItem key={opt.value} value={String(opt.value)}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Default status */}
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-[#ECEFF4]">
            默认谱面状态
          </label>
          <Select
            value={String(settings.defaultStatus)}
            onValueChange={(val) => setDefaultStatus(Number(val))}
          >
            <SelectTrigger className="w-[160px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {STATUS_OPTIONS.map((opt) => (
                <SelectItem key={opt.value} value={String(opt.value)}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Error */}
        {error && (
          <p className="text-sm text-red-400">{error}</p>
        )}

        {/* Save */}
        <Button
          variant="accent"
          onClick={save}
          disabled={isSaving}
          className="w-fit"
        >
          {isSaving ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Save className="h-4 w-4" />
          )}
          保存设置
        </Button>
      </div>
    </div>
  );
}
