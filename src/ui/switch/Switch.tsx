import * as SwitchPrimitive from "@radix-ui/react-switch";
import { useId } from "react";
import * as styles from "./Switch.css";

type SwitchProps = SwitchPrimitive.SwitchProps & {
  label: string;
  description?: string;
};

export const Switch = ({ label, description, id: providedId, ...props }: SwitchProps) => {
  const generatedId = useId();
  const id = providedId ?? generatedId;
  const descriptionId = description ? `${id}-description` : undefined;

  return (
    <div className={styles.row}>
      <div className={styles.copy}>
        <label className={styles.label} htmlFor={id}>{label}</label>
        {description && <p className={styles.description} id={descriptionId}>{description}</p>}
      </div>
      <SwitchPrimitive.Root className={styles.root} id={id} aria-describedby={descriptionId} {...props}>
        <SwitchPrimitive.Thumb className={styles.thumb} />
      </SwitchPrimitive.Root>
    </div>
  );
};
