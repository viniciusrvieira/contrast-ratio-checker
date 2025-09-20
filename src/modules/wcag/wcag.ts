import { ContrastRatio } from "../index"

import { PxConversion } from "../../enums"

import {
    CustomValidation,
    RGB,
    ValidationOptions,
    WCAGValidation,
} from "../../types"

export class WCAG {
    // Uses WCAG 2.0

    private static getLargeTextValidation(fontSizePx: number, bold: Boolean) {
        try {
            const fontSizePt = fontSizePx * PxConversion.PX_TO_PT_RATIO

            if (fontSizePt >= 18 || (fontSizePt >= 14 && bold)) {
                return true
            } else {
                return false
            }
        } catch (err) {
            throw Error(`Failed to getLargeTextValidation at WCAG: ${err}`)
        }
    }

    private static getCustomRatioValidation(
        ratio: number,
        custom: number | null = null
    ): Object | CustomValidation {
        try {
            const validation = custom
                ? { CUSTOM: ratio >= custom ? true : false }
                : {}

            return validation
        } catch (err) {
            throw Error(`Failed to getCustomRatioValidation at WCAG: ${err}`)
        }
    }

    public static getRatioValidation(
        ratio: number,
        fontSizePx = 16,
        bold: Boolean = false
    ): WCAGValidation {
        // Uses WCAG 2.0
        try {
            const largeText = WCAG.getLargeTextValidation(fontSizePx, bold)

            const aaRatio = largeText ? 3 : 4.5
            const aaaRatio = largeText ? 4.5 : 7

            return {
                WCAG_AA: ratio >= aaRatio ? true : false,
                WCAG_AAA: ratio >= aaaRatio ? true : false,
            }
        } catch (err) {
            throw Error(`Failed to getRatioValidation at WCAG: ${err}`)
        }
    }

    public static getRatioValidationByRgb(
        rgb1: RGB,
        rgb2: RGB,
        options: ValidationOptions | null = null
    ): WCAGValidation {
        try {
            const ratio = ContrastRatio.getByRgb(rgb1, rgb2)

            const { WCAG_AA, WCAG_AAA } = WCAG.getRatioValidation(
                ratio,
                options?.fontSizePx,
                options?.bold
            )

            const customValidation = WCAG.getCustomRatioValidation(
                ratio,
                options?.custom
            )

            return {
                WCAG_AA,
                WCAG_AAA,
                ...customValidation,
            }
        } catch (err) {
            throw Error(`Failed to getRatioValidationByRgb at WCAG: ${err}`)
        }
    }

    public static getRatioValidationByHex(
        hex1: string,
        hex2: string,
        options: ValidationOptions | null = null
    ): WCAGValidation {
        try {
            const ratio = ContrastRatio.getByHex(hex1, hex2)

            const { WCAG_AA, WCAG_AAA } = WCAG.getRatioValidation(
                ratio,
                options?.fontSizePx,
                options?.bold
            )

            const customValidation = WCAG.getCustomRatioValidation(
                ratio,
                options?.custom
            )

            return {
                WCAG_AA,
                WCAG_AAA,
                ...customValidation,
            }
        } catch (err) {
            throw Error(`Failed to getRatioValidationByHex at WCAG: ${err}`)
        }
    }
}
