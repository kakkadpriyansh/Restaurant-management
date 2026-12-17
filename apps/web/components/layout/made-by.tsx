"use client";

import { MAKER_NAME, MAKER_URL } from "@/lib/brand";
import { useI18n } from "@/lib/i18n/context";

export function MadeBy({ className }: { className?: string }) {
  const { t } = useI18n();
  return (
    <a href={MAKER_URL} target="_blank" rel="noopener noreferrer" className={className}>
      {t("Made by {name}", { name: MAKER_NAME })}
    </a>
  );
}
