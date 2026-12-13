import { useState, type FormEvent } from "react";
import { Button } from "./shimana-ui/ui/button/Button";
import { SelectField, TextField } from "./shimana-ui/ui/field/Field";
import { Switch } from "./shimana-ui/ui/switch/Switch";
import * as styles from "./app.css";

const frequencies = [
  { value: "daily", label: "毎日" },
  { value: "weekly", label: "毎週" },
] as const;

export const App = () => {
  const [dark, setDark] = useState(false);
  const [saved, setSaved] = useState(false);

  const toggleTheme = () => {
    const next = !dark;
    document.documentElement.dataset.theme = next ? "dark" : "light";
    setDark(next);
  };

  const save = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaved(true);
  };

  return (
    <main className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.heading}>通知の設定</h1>
        <Button variant="ghost" size="sm" aria-pressed={dark} onClick={toggleTheme}>
          ダーク表示
        </Button>
      </div>
      <form className={styles.form} onSubmit={save}>
        <TextField label="通知先のメールアドレス" type="email" name="email" autoComplete="email" required />
        <SelectField label="まとめて送る頻度" name="frequency" defaultValue="weekly">
          {frequencies.map((frequency) => (
            <option key={frequency.value} value={frequency.value}>
              {frequency.label}
            </option>
          ))}
        </SelectField>
        <Switch label="期限の前日に知らせる" description="期限のあるタスクだけが対象です。" defaultChecked />
        <div>
          <Button type="submit">保存する</Button>
        </div>
        <p className={styles.status} role="status">
          {saved ? "保存しました" : ""}
        </p>
      </form>
    </main>
  );
};
