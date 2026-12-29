export interface LabelImage {
  label: string,
  iconName: string
}

export const LABEL_ICONS: LabelImage[] = [
  {label: "METER", iconName: "data_exploration"},
  {label: "MAIN", iconName: "home"},
  {label: "ATTENTION", iconName: "priority_high"},
  {label: "QUESTION", iconName: "question_mark"},
]

const ICON_BY_LABEL = new Map(
  LABEL_ICONS.map(({ label, iconName }) => [label, iconName])
);

export function getIconName(label: string | null | undefined): string | null {
  if (!label) {
    return null
  }
  return ICON_BY_LABEL.get(label) ?? null;
}
