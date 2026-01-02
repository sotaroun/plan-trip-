"use client";

import React from "react";
import styles from "./ItineraryEditShell.module.css";

type Props = {
  /** 例：DayTabs / SortModeToggle など */
  timelineHeader?: React.ReactNode;
  /** 例：TimelineEditor（リスト本体） */
  timelineBody: React.ReactNode;
  /** 例：PeopleCounter / TimelineSummary / 便利ツール など */
  sidebar?: React.ReactNode;
  /** 例：下部ドック（保存・見る / 追加 / 便利機能） */
  dock?: React.ReactNode;
};

export function ItineraryEditShell({
  timelineHeader,
  timelineBody,
  sidebar,
  dock,
}: Props) {
  return (
    <div className={styles.layout}>
      <div className={styles.main}>
        <section className={styles.timeline}>
          {timelineHeader ? (
            <div className={styles.timelineHeader}>{timelineHeader}</div>
          ) : null}

          <div className={styles.timelineBody}>{timelineBody}</div>
        </section>

        <aside className={styles.sidebar}>{sidebar}</aside>
      </div>

      {dock ? <div className={styles.dock}>{dock}</div> : null}
    </div>
  );
}
