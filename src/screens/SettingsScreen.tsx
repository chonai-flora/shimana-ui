import { useState } from "react";
import { Check } from "lucide-react";
import { Button } from "../ui/button/Button";
import { TextareaField, TextField } from "../ui/field/Field";
import { Switch } from "../ui/switch/Switch";
import * as styles from "./screens.css";

export const SettingsScreen = () => {
  const [saved, setSaved] = useState(false);

  return (
    <div className={styles.narrowScreen} data-screen="settings">
      <header className={styles.pageHeader}>
        <h1 className={styles.heading}>プロフィールと通知</h1>
        <p className={styles.lead}>公開される情報と、受け取る通知を変更できます。</p>
      </header>

      <form className={styles.settingsForm} onSubmit={(event) => { event.preventDefault(); setSaved(true); }} onChange={() => setSaved(false)}>
        <section className={styles.settingsSection} aria-labelledby="profile-heading">
          <div className={styles.settingsIntro}>
            <h2 className={styles.sectionHeading} id="profile-heading">プロフィール</h2>
            <p className={styles.settingsDescription}>ほかの利用者に表示する情報です。</p>
          </div>
          <div className={styles.fields}>
            <TextField label="表示名" defaultValue="かいと" maxLength={40} />
            <TextareaField label="自己紹介" optional defaultValue="瀬戸内の島で、暮らしに役立つ小さな道具を作っています。" help="160文字以内で入力してください。" maxLength={160} />
          </div>
        </section>

        <section className={styles.settingsSection} aria-labelledby="contact-heading">
          <div className={styles.settingsIntro}>
            <h2 className={styles.sectionHeading} id="contact-heading">連絡先</h2>
            <p className={styles.settingsDescription}>重要なお知らせの送信先です。</p>
          </div>
          <div className={styles.fields}>
            <TextField label="メールアドレス" type="email" defaultValue="kaito@example.com" autoComplete="email" />
          </div>
        </section>

        <section className={styles.settingsSection} aria-labelledby="notification-heading">
          <div className={styles.settingsIntro}>
            <h2 className={styles.sectionHeading} id="notification-heading">通知</h2>
            <p className={styles.settingsDescription}>必要な情報だけ受け取れます。</p>
          </div>
          <div className={styles.fields}>
            <Switch label="サービスからのお知らせ" description="機能変更やメンテナンス情報をメールで受け取る" defaultChecked />
            <Switch label="週ごとのまとめ" description="毎週月曜日に利用状況のまとめを受け取る" />
          </div>
        </section>

        <div className={styles.actionBar}>
          <span className={styles.saved} role="status">{saved && <><Check aria-hidden="true" />保存しました</>}</span>
          <Button type="submit">保存する</Button>
        </div>
      </form>
    </div>
  );
};
