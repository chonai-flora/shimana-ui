import { Button } from "../ui/button/Button";
import { TextField } from "../ui/field/Field";
import { Switch } from "../ui/switch/Switch";
import * as styles from "./foundations.css";

const modes = [
  { theme: "light", label: "ライト" },
  { theme: "dark", label: "ダーク" },
] as const;

export const ThemeSpecimens = () => (
  <div className={styles.comparison}>
    {modes.map(({ theme, label }) => (
      <div className={styles.specimen} data-theme={theme} key={theme}>
        <p className={styles.specimenMode}>{label}</p>
        <p className={styles.specimenTitle}>週ごとのまとめ</p>
        <p className={styles.specimenText}>毎週月曜日の朝に、前週の利用状況をメールで送ります。</p>
        <ul className={styles.statusList}>
          <li data-tone="success">保存しました</li>
          <li data-tone="warning">まもなく終了</li>
          <li data-tone="destructive">送信できませんでした</li>
        </ul>
        <TextField label="送信先" defaultValue="name@example.com" />
        <Switch label="メールで受け取る" defaultChecked />
        <div className={styles.specimenActions}>
          <Button size="sm">保存する</Button>
          <Button size="sm" variant="secondary">下書きに戻す</Button>
          <Button size="sm" variant="outline">送信例を見る</Button>
        </div>
      </div>
    ))}
  </div>
);
