import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { Button } from "../ui/button/Button";
import * as styles from "./screens.css";

const meals = [
  { day: "月", date: 14, name: "鮭ときのこの炊き込みご飯", detail: "豆腐のみそ汁、小松菜のおひたし" },
  { day: "火", date: 15, name: "鶏肉と根菜の甘辛煮", detail: "白菜の浅漬け" },
  { day: "水", date: 16, name: "トマトとひよこ豆のカレー", detail: "にんじんのラペ" },
  { day: "木", date: 17, name: "焼きうどん", detail: "わかめと卵のスープ" },
  { day: "金", date: 18, name: "未定", detail: "帰宅時間を確認して決める" },
] as const;

const shopping = ["鮭 2切れ", "鶏もも肉 300g", "しめじ 1パック", "小松菜 1束", "ひよこ豆 1缶"];

export const MealPlanner = () => (
  <div className={styles.screen} data-screen="meals">
    <header className={styles.pageHeader}>
      <h1 className={styles.heading}>今週の献立</h1>
      <p className={styles.lead}>決まっている日だけ記録して、買い物に必要なものをまとめます。</p>
    </header>

    <div className={styles.weekNav}>
      <Button variant="ghost" size="icon" aria-label="前の週"><ChevronLeft aria-hidden="true" /></Button>
      <p className={styles.weekLabel}>12月14日〜20日</p>
      <Button variant="ghost" size="icon" aria-label="次の週"><ChevronRight aria-hidden="true" /></Button>
    </div>

    <div className={styles.plannerLayout}>
      <section aria-labelledby="meal-list-heading">
        <h2 id="meal-list-heading" className={styles.sectionHeading}>平日の予定</h2>
        <ol className={styles.mealList}>
          {meals.map((meal) => (
            <li className={styles.mealRow} key={meal.date} data-undecided={meal.name === "未定" ? "" : undefined}>
              <p className={styles.mealDay}>
                <span className={styles.mealDate}>{meal.date}</span>
                <span>{meal.day}曜日</span>
              </p>
              <div>
                <p className={styles.mealName}>{meal.name}</p>
                <p className={styles.mealDetail}>{meal.detail}</p>
              </div>
              <Button className={styles.rowAction} variant="ghost" size="sm" aria-label={`12月${meal.date}日の献立を変更`}>
                変更
              </Button>
            </li>
          ))}
        </ol>
        <Button className={styles.afterList} variant="outline"><Plus aria-hidden="true" />週末の献立を追加</Button>
      </section>

      <aside className={styles.shopping} aria-labelledby="shopping-heading">
        <h2 id="shopping-heading" className={styles.sectionHeading}>買い物メモ</h2>
        <p className={styles.resultMeta}>献立から{shopping.length}件を追加しました</p>
        <ul className={styles.shoppingList}>
          {shopping.map((item) => (
            <li key={item}>
              <label className={styles.shoppingItem}>
                <input className={styles.checkbox} type="checkbox" />
                {item}
              </label>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  </div>
);
