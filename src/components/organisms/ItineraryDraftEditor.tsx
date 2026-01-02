import React, { useCallback } from "react";
import { useAutoSave } from "@/hooks/useAutoSave";
import { AutoSaveStatusIndicator } from "@/components/atoms/AutoSaveStatusIndicator";
import type { ItineraryDraft } from "@/types/itinerary";

export const ItineraryDraftEditor: React.FC = () => {
  const { draft, updateDraft, status, forceSave } = useAutoSave();

  const handleBasicInfoChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { name, value } = e.target;

      const newDraft: ItineraryDraft = {
        ...draft,
        basicInfo: {
          ...(draft.basicInfo ?? {
            title: "",
            prefecture: "",
            startDate: "",
            endDate: "",
          }),
          [name]: value,
        },
      };

      updateDraft(newDraft);
    },
    [draft, updateDraft]
  );

  const title = draft.basicInfo?.title ?? "";
  const prefecture = draft.basicInfo?.prefecture ?? "";
  const startDate = draft.basicInfo?.startDate ?? "";
  const endDate = draft.basicInfo?.endDate ?? "";

  return (
    <form className="p-4 space-y-6">
      <h2>旅のしおり編集ドラフト</h2>

      {/* タイトル */}
      <div className="flex flex-col">
        <label htmlFor="title" className="font-bold">
          旅行タイトル
        </label>
        <input
          id="title"
          name="title"
          value={title}
          onChange={handleBasicInfoChange}
          onBlur={forceSave}
          className="border p-2"
        />
      </div>

      {/* 都道府県（destination相当） */}
      <div className="flex flex-col">
        <label htmlFor="prefecture" className="font-bold">
          都道府県
        </label>
        <input
          id="prefecture"
          name="prefecture"
          value={prefecture}
          onChange={handleBasicInfoChange}
          onBlur={forceSave}
          className="border p-2"
        />
      </div>

      {/* 日付 */}
      <div className="flex flex-col">
        <label htmlFor="startDate" className="font-bold">
          開始日
        </label>
        <input
          id="startDate"
          name="startDate"
          value={startDate}
          onChange={handleBasicInfoChange}
          onBlur={forceSave}
          className="border p-2"
        />
      </div>

      <div className="flex flex-col">
        <label htmlFor="endDate" className="font-bold">
          終了日
        </label>
        <input
          id="endDate"
          name="endDate"
          value={endDate}
          onChange={handleBasicInfoChange}
          onBlur={forceSave}
          className="border p-2"
        />
      </div>

      <hr />

      {/* 自動保存ステータス */}
      <div className="flex justify-end">
        <AutoSaveStatusIndicator
          status={status}
          // ↓ draft.lastSavedAt が存在しないなら、ここは一旦 undefined にするか
          // useAutoSave側が lastSavedAt を返す形にするのが理想
          lastSavedAt={(draft as any).lastSavedAt}
        />
      </div>

      <button
        type="button"
        onClick={forceSave}
        disabled={status === "saved"}
        className="bg-blue-500 text-white p-2 rounded disabled:bg-gray-400"
      >
        手動で保存
      </button>
    </form>
  );
};
