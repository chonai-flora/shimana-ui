import { Download, Plus } from "lucide-react";
import { Button } from "../ui/button/Button";
import { SelectField, TextField } from "../ui/field/Field";
import { Switch } from "../ui/switch/Switch";
import { ThemeSpecimens } from "./ThemeSpecimens";
import * as screen from "./screens.css";
import * as styles from "./foundations.css";

const colorRoles = [
  ["background", "背景", "ページ全体の地"],
  ["surface", "面", "入力欄、ヘッダー、浮いていない領域"],
  ["surfaceSubtle", "淡い面", "ホバー、無効状態、区別したい補助領域"],
  ["foreground", "文字", "本文と見出し"],
  ["foregroundMuted", "補助文", "説明、メタ情報"],
  ["border", "境界", "一覧の区切り"],
  ["borderStrong", "強い境界", "入力欄の枠。3:1以上"],
  ["primary", "主要操作", "1画面で最も重要な操作、選択状態"],
  ["secondary", "副操作", "主要操作の隣に置く操作、現在地"],
  ["accent", "強調", "注意を引く小さな印に限定"],
  ["success", "成功", "完了と利用可能な状態"],
  ["warning", "注意", "期限や残りわずかな状態"],
  ["destructive", "破壊的操作", "削除とエラー"],
  ["info", "情報", "補足のお知らせ"],
  ["focus", "フォーカス", "キーボード操作の現在位置"],
] as const satisfies readonly (readonly [keyof typeof styles.swatchColor, string, string])[];

const typeScale = [
  ["2xl", "28px", "ページ見出し"],
  ["xl", "22px", "表現テーマの小見出し"],
  ["lg", "18px", "セクション見出し"],
  ["md", "16px", "本文、項目名"],
  ["sm", "14px", "ラベル、ボタン、補助文"],
  ["xs", "12px", "注記。主要情報には使わない"],
] as const satisfies readonly (readonly [keyof typeof styles.typeSample, string, string])[];

export const Foundations = () => (
  <div className={screen.screen} data-screen="foundations">
    <header className={screen.pageHeader}>
      <h1 className={screen.heading}>基礎</h1>
      <p className={screen.lead}>色、文字、基本コンポーネントを実際のトークンで確認します。</p>
    </header>

    <section className={styles.section} aria-labelledby="modes-heading">
      <h2 className={screen.sectionHeading} id="modes-heading">ライトとダーク</h2>
      <p className={styles.sectionNote}>主要操作はスレートブルー。寒色の無彩色を基調にし、状態色は文字でも区別します。</p>
      <ThemeSpecimens />
    </section>

    <section className={styles.section} aria-labelledby="roles-heading">
      <h2 className={screen.sectionHeading} id="roles-heading">色の役割</h2>
      <div className={styles.tableScroll} role="region" aria-labelledby="roles-heading" tabIndex={0}>
      <table className={styles.table}>
        <thead>
          <tr><th scope="col">色</th><th scope="col">役割</th><th scope="col">用途</th><th scope="col">CSS変数</th></tr>
        </thead>
        <tbody>
          {colorRoles.map(([token, role, usage]) => (
            <tr key={token}>
              <td><span className={`${styles.swatch} ${styles.swatchColor[token]}`} /></td>
              <th scope="row">{role}</th>
              <td>{usage}</td>
              <td><code className={styles.code}>--shimana-color-{token}</code></td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>
    </section>

    <section className={styles.section} aria-labelledby="type-heading">
      <h2 className={screen.sectionHeading} id="type-heading">文字</h2>
      <p className={styles.sectionNote}>Noto Sans JP。本文は16px、行間1.7。見出しは約物を詰め、本文は詰めません。</p>
      <dl className={styles.typeList}>
        {typeScale.map(([size, px, usage]) => (
          <div className={styles.typeRow} key={size}>
            <dt className={styles.typeMeta}>{px}<span>{usage}</span></dt>
            <dd className={styles.typeSample[size]}>近くの施設を探す 2027年5月22日</dd>
          </div>
        ))}
      </dl>
    </section>

    <section className={styles.section} aria-labelledby="components-heading">
      <h2 className={screen.sectionHeading} id="components-heading">基本コンポーネント</h2>
      <div className={styles.componentRow}>
        <Button><Plus aria-hidden="true" />追加する</Button>
        <Button variant="secondary">下書きに戻す</Button>
        <Button variant="outline"><Download aria-hidden="true" />書き出す</Button>
        <Button variant="ghost">閉じる</Button>
        <Button variant="destructive">削除する</Button>
        <Button disabled>保存する</Button>
      </div>
      <div className={styles.fieldGrid}>
        <TextField label="プロジェクト名" placeholder="例: 週末の献立" help="あとから変更できます。" />
        <TextField label="メールアドレス" type="email" defaultValue="name@example" error="メールアドレスの形式を確認してください。例: name@example.com" />
        <SelectField label="通知の頻度" defaultValue="weekly" help="重要なお知らせは頻度に関係なく送ります。">
          <option value="daily">毎日</option>
          <option value="weekly">毎週</option>
          <option value="never">受け取らない</option>
        </SelectField>
        <Switch label="週ごとのまとめ" description="毎週月曜日に利用状況を受け取る" />
      </div>
    </section>
  </div>
);
