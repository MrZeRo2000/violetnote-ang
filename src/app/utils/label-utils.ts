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

export function getIconName(label: string | null | undefined): string | null {
  if (!label) {
    return null
  }
  const found = LABEL_ICONS.filter(v => v.label === label)
  if (found.length === 1) {
    return found[0].iconName
  } else {
    return null
  }
}
