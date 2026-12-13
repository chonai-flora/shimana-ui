import { ArrowRight, CalendarDays } from "lucide-react";
import { Button } from "../ui/button/Button";
import * as styles from "./screens.css";

const schedule = [
  ["12:30", "潮騒楽団", "海のステージ"],
  ["14:10", "matoi", "森のステージ"],
  ["16:00", "青葉市民合唱団", "海のステージ"],
  ["18:20", "灯台トリオ", "森のステージ"],
];

export const FestivalScreen = () => {
  return (
    <div className={styles.festival} data-theme="festival" data-screen="festival">
      <div className={styles.festivalInner}>
        <div className={styles.festivalMeta}>
          <span>2027年5月22日(土)</span>
          <span>島波公園・旧灯台広場</span>
        </div>
        <h1 className={styles.festivalTitle}>島の音楽祭</h1>
        <p className={styles.festivalLead}>二つのステージを歩きながら、島で生まれた音と風景を一日かけて楽しむ野外音楽祭です。</p>
        <div className={styles.festivalActions}>
          <Button size="lg">入場券を購入<ArrowRight aria-hidden="true" /></Button>
          <Button size="lg" variant="outline"><CalendarDays aria-hidden="true" />予定に追加</Button>
        </div>

        <section className={styles.schedule} aria-labelledby="schedule-heading">
          <h2 id="schedule-heading" className={styles.sectionHeading}>出演予定</h2>
          {schedule.map(([time, artist, stage]) => (
            <div className={styles.scheduleRow} key={`${time}-${artist}`}>
              <time className={styles.scheduleTime}>{time}</time>
              <h3 className={styles.artist}>{artist}</h3>
              <span className={styles.stage}>{stage}</span>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
};
