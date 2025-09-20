import { ContrastRatio, WCAG } from "./modules"

import { WCAGValidation, RGB, ValidationOptions } from "./types"

export class ContrastRatioChecker {
    constructor() {}

    getContrastRatioByLuminance(l1: number, l2: number): number {
        try {
            return ContrastRatio.getByLuminance(l1, l2)
        } catch (err) {
            throw Error(
                `Failed to getContrastRatioByLuminance at ConstrastRatioChecker: ${err}`
            )
        }
    }

    getContrastRatioByRgb(rgb1: RGB, rgb2: RGB): number {
        try {
            return ContrastRatio.getByRgb(rgb1, rgb2)
        } catch (err) {
            throw Error(
                `Failed to getContrastRatioByRgb at ConstrastRatioChecker: ${err}`
            )
        }
    }

    getContrastRatioByHex(hex1: string, hex2: string): number {
        try {
            return ContrastRatio.getByHex(hex1, hex2)
        } catch (err) {
            throw Error(
                `Failed to getContrastRatioByHex at ConstrastRatioChecker: ${err}`
            )
        }
    }

    /* Validations Methods */

    getWcagRatioValidation(
        ratio: number,
        fontSizePx = 16,
        bold: Boolean = false
    ): WCAGValidation {
        try {
            return WCAG.getRatioValidation(ratio, fontSizePx, bold)
        } catch (err) {
            throw Error(
                `Failed to getWcagRatioValidation at ConstrastRatioChecker: ${err}`
            )
        }
    }

    getRatioValidationByRgb(
        rgb1: RGB,
        rgb2: RGB,
        options: ValidationOptions | null = null
    ): WCAGValidation {
        try {
            return WCAG.getRatioValidationByRgb(rgb1, rgb2, options)
        } catch (err) {
            throw Error(
                `Failed to getRatioValidationByRgb at ConstrastRatioChecker: ${err}`
            )
        }
    }

    getRatioValidationByHex(
        hex1: string,
        hex2: string,
        options: ValidationOptions | null = null
    ): WCAGValidation {
        try {
            return WCAG.getRatioValidationByHex(hex1, hex2, options)
        } catch (err) {
            throw Error(
                `Failed to getRatioValidationByHex at ConstrastRatioChecker: ${err}`
            )
        }
    }
}
