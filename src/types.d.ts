export interface RGB {
    red: number
    green: number
    blue: number
}

export interface WCAGValidation extends Partial<CustomValidation> {
    WCAG_AA: Boolean
    WCAG_AAA: Boolean
}

export interface CustomValidation {
    CUSTOM: Boolean
}

export interface ValidationOptions {
    custom?: number | null
    fontSizePx?: number
    bold?: Boolean
}
