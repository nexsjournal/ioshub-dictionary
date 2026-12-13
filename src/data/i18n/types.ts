export interface EntryTranslation {
  quote: string
  summary: string
  detail?: string[]
  aliases?: string[]
  /** key = StateVariant.name */
  stateNames?: Record<string, string>
  /** key = StateVariant.name */
  states?: Record<string, string>
  /** key = ApiMapping.term */
  apiTerms?: Record<string, string>
  /** key = ApiMapping.term */
  apiNotes?: Record<string, string>
  prompt?: string
  pitfalls?: string[]
  /** key = confusable entry id */
  confusable?: Record<string, string>
}

export type EntryTranslationMap = Record<string, EntryTranslation>

export type DemoTranslationMap = Record<string, string>
