import { useState, type FormEvent } from "react";
import { Search } from "lucide-react";
import { Button } from "../ui/button/Button";
import { SelectField, TextField } from "../ui/field/Field";
import * as styles from "./screens.css";

type FacilityType = "public" | "work";
type Availability = "open" | "closingSoon" | "closed";

type Facility = {
  name: string;
  type: FacilityType;
  access: string;
  category: string;
  note: string;
  availability: Availability;
  hours: string;
};

const facilities: readonly Facility[] = [
  { name: "しまなみ交流図書室", type: "public", access: "徒歩8分", category: "図書館", note: "閲覧席24席。電源のある机は6席です。", availability: "open", hours: "18:00まで" },
  { name: "港町コミュニティセンター", type: "public", access: "徒歩12分", category: "公共施設", note: "多目的室と学習スペースを利用できます。", availability: "closingSoon", hours: "17:30まで" },
  { name: "中央公園休憩所", type: "public", access: "自転車7分", category: "公園", note: "屋根付きの休憩所。飲料の自動販売機があります。", availability: "open", hours: "終日" },
  { name: "海辺のワークラウンジ", type: "work", access: "バス15分", category: "コワーキング", note: "1時間単位で利用できます。オンライン予約に対応しています。", availability: "closed", hours: "本日休業" },
];

const availabilityLabel = {
  open: "利用可",
  closingSoon: "まもなく終了",
  closed: "休業",
} as const satisfies Record<Availability, string>;

const typeOptions = [
  { value: "all", label: "すべて" },
  { value: "public", label: "公共施設" },
  { value: "work", label: "作業場所" },
] as const;

type TypeFilter = (typeof typeOptions)[number]["value"];

const isTypeFilter = (value: string): value is TypeFilter => typeOptions.some((option) => option.value === value);

const matches = (facility: Facility, keyword: string, type: TypeFilter) => {
  const text = `${facility.name}${facility.category}${facility.note}`;
  return (type === "all" || facility.type === type) && text.includes(keyword.trim());
};

export const FacilitySearch = () => {
  const [keyword, setKeyword] = useState("");
  const [type, setType] = useState<TypeFilter>("all");
  const [applied, setApplied] = useState<{ keyword: string; type: TypeFilter }>({ keyword: "", type: "all" });
  const results = facilities.filter((facility) => matches(facility, applied.keyword, applied.type));

  const submit = (event: FormEvent) => {
    event.preventDefault();
    setApplied({ keyword, type });
  };

  return (
    <div className={styles.screen} data-screen="search">
      <header className={styles.pageHeader}>
        <h1 className={styles.heading}>近くの施設を探す</h1>
        <p className={styles.lead}>現在地から利用できる公共施設と作業場所を検索します。</p>
      </header>

      <form className={styles.toolbar} role="search" onSubmit={submit}>
        <TextField label="キーワード" placeholder="例: 電源、図書館" value={keyword} onChange={(event) => setKeyword(event.target.value)} />
        <SelectField
          label="施設の種類"
          value={type}
          onChange={(event) => {
            if (isTypeFilter(event.target.value)) setType(event.target.value);
          }}
        >
          {typeOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
        </SelectField>
        <Button type="submit"><Search aria-hidden="true" />検索する</Button>
      </form>

      <div className={styles.resultSummary} role="status">
        <span><strong className={styles.count}>{results.length}件</strong>の施設</span>
        <span>距離が近い順</span>
      </div>

      {results.length === 0 ? (
        <div className={styles.empty}>
          <p className={styles.emptyTitle}>条件に合う施設はありません</p>
          <p className={styles.resultMeta}>キーワードを短くするか、施設の種類を「すべて」に戻してください。</p>
        </div>
      ) : (
        <ol className={styles.resultList}>
          {results.map((facility) => (
            <li className={styles.resultItem} key={facility.name}>
              <div className={styles.resultBody}>
                <h2 className={styles.resultTitle}>{facility.name}</h2>
                <p className={styles.resultMeta}>{facility.access}・{facility.category}</p>
                <p className={styles.resultNote}>{facility.note}</p>
              </div>
              <p className={styles.status} data-availability={facility.availability}>
                <span className={styles.statusLabel}>{availabilityLabel[facility.availability]}</span>
                <span className={styles.statusHours}>{facility.hours}</span>
              </p>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
};
