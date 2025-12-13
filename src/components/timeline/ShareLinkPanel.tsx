"use client";

import { useMemo, useState } from "react";
import { ShareLinkResult } from "@/lib/shareLink";

interface ShareLinkPanelProps {
  shareLink: ShareLinkResult;
  onReissue: () => void;
}

const formatDate = (value?: Date) => {
  if (!value) return "";
  return new Intl.DateTimeFormat("ja-JP", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(value);
};

export default function ShareLinkPanel({ shareLink, onReissue }: ShareLinkPanelProps) {
  const [copied, setCopied] = useState(false);

  const shareDescription = useMemo(() => {
    if (!shareLink.url) return "共有リンクを準備中";
    if (!shareLink.isShort) return "URL 長が十分短いのでそのまま共有できます";
    const expiry = shareLink.expiresAt ? formatDate(shareLink.expiresAt) : "30日後";
    return `内容が多いため短縮URLを発行しました（有効期限 ${expiry}。期限後は閲覧不可 / 再発行可）`;
  }, [shareLink]);

  const handleCopy = async () => {
    if (!shareLink.url) return;
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard) {
        await navigator.clipboard.writeText(shareLink.url);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = shareLink.url;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.focus();
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="space-y-3 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-white">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Share</p>
        <p className="text-lg font-semibold">共有リンク（テスト実装）</p>
        <p className="text-xs text-slate-400">実装イメージとして動作するスタブです。実サービス連携時に差し替え可能です。</p>
      </div>

      <div className="space-y-2 rounded-xl border border-white/10 bg-slate-900/50 p-3">
        <div className="flex items-center gap-2 text-xs text-slate-300">
          <span className="rounded-full bg-pink-500/10 px-2 py-0.5 text-pink-100">{shareLink.isShort ? "短縮URL" : "通常URL"}</span>
          <span>元の長さ: {shareLink.originalLength} 文字</span>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <div className="flex-1 truncate rounded-xl bg-white/5 px-3 py-2 text-xs text-slate-100">
            {shareLink.url || "生成中..."}
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={handleCopy}
              disabled={!shareLink.url}
              className="min-w-[88px] rounded-xl border border-white/20 px-3 py-2 text-xs font-semibold text-white transition hover:border-pink-200 disabled:opacity-50"
            >
              {copied ? "コピー済" : "コピー"}
            </button>
            <button
              type="button"
              onClick={onReissue}
              className="rounded-xl border border-white/20 px-3 py-2 text-xs font-semibold text-white transition hover:border-pink-200"
            >
              再発行
            </button>
          </div>
        </div>
        <p className="text-xs text-slate-300">{shareDescription}</p>
      </div>
    </div>
  );
}
