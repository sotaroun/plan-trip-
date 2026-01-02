"use client";

import { useParams, useRouter } from "next/navigation";
import styles from "./EditHtmlShell.module.css";

import PeopleCounter from "@/components/timeline/PeopleCounter";
import SortModeToggle from "@/components/timeline/SortModeToggle";
import TimelineItemRow from "@/components/timeline/TimelineItemRow";
import TimelineSummary from "@/components/timeline/TimelineSummary";

import { useTimelineState } from "@/components/timeline/useTimelineState";
import {
  CATEGORY_OPTIONS,
  SUMMARY_CATEGORY_META,
} from "@/components/timeline/timelineConstants";

export default function EditPage() {
  const params = useParams();
  const itineraryId = params.id as string;
  const router = useRouter();

  const {
    sortedItems,
    sortMode,
    setSortMode,
    peopleCount,
    setPeopleCount,
    categoryTotals,
    totalAmount,
    perPersonAmount,
    updateItem,
    deleteItem,
    addItem,
    moveItem,
  } = useTimelineState();

  return (
    <div className={styles.layout}>
      <header className={styles.header}>
        <button className={styles.backBtn} onClick={() => router.push("/")}>
          ← ホームへ
        </button>

        <div className={styles.title}>
          <strong>旅のタイムライン編集</strong>
          <small>ID: {itineraryId}</small>
        </div>

        <div className={styles.chip}>編集中</div>
      </header>

      <div className={styles.main}>
        <section className={styles.timeline}>
          <div className={styles.dayTabs}>
            <button className={styles.active}>タイムライン</button>

            {/* ここに “機能のトグル” を差し込む */}
            <SortModeToggle value={sortMode} onChange={setSortMode} />
          </div>

          <div className={styles.timelineBody}>
            {sortedItems.map((item, index) => (
              <div key={item.id} className={styles.item}>
                <span className={styles.itemTime}>
                  {item.time && item.time !== "" ? item.time : "--:--"}
                </span>
                <span className={styles.dot} aria-hidden="true" />

                {/* 機能付きのRowはそのまま使う（最短） */}
                <TimelineItemRow
                  item={item}
                  sortMode={sortMode}
                  categoryOptions={CATEGORY_OPTIONS}
                  isFirst={index === 0}
                  isLast={index === sortedItems.length - 1}
                  onChange={updateItem}
                  onDelete={deleteItem}
                  onMove={moveItem}
                />
              </div>
            ))}

            <div style={{ marginTop: 12 }}>
              <button className={styles.backBtn} onClick={addItem}>
                + 項目を追加
              </button>
            </div>
          </div>
        </section>

        <aside className={styles.sidebar}>
          <div className={styles.sideCard}>
            <div className={styles.sideTitle}>人数</div>
            <PeopleCounter value={peopleCount} onChange={setPeopleCount} />
          </div>

          <div className={styles.sideCard}>
            <div className={styles.sideTitle}>予算サマリー</div>
            <TimelineSummary
              categoryTotals={categoryTotals}
              totalAmount={totalAmount}
              perPersonAmount={perPersonAmount}
              peopleCount={peopleCount}
              onPeopleChange={setPeopleCount}
              categoryMeta={SUMMARY_CATEGORY_META}
              showPeopleCounter={false}
            />
          </div>
        </aside>
      </div>
    </div>
  );
}
