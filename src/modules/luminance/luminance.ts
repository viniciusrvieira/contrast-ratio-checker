import { RGB } from "../../enums"
import { RGB as RGBType } from "../../types"

export class Luminance {
    // WCAG 2.1 relative luminance coefficients
    private static readonly RED_COEFFICIENT = 0.2126
    private static readonly GREEN_COEFFICIENT = 0.7152
    private static readonly BLUE_COEFFICIENT = 0.0722

    // WCAG gamma correction threshold and divisor
    private static readonly GAMMA_THRESHOLD = 0.03928
    private static readonly LINEAR_DIVISOR = 12.92
    private static readonly GAMMA_EXPONENT = 2.4
    private static readonly GAMMA_OFFSET = 0.055
    private static readonly GAMMA_DIVISOR = 1.055

    public static get(rgb: RGBType): number {
        try {
            const standardRed = rgb.red / RGB.MAX_VALUE
            const standardGreen = rgb.green / RGB.MAX_VALUE
            const standardBlue = rgb.blue / RGB.MAX_VALUE

            const R = Luminance._getRelativeComponent(standardRed)
            const G = Luminance._getRelativeComponent(standardGreen)
            const B = Luminance._getRelativeComponent(standardBlue)

            return (
                Luminance.RED_COEFFICIENT * R +
                Luminance.GREEN_COEFFICIENT * G +
                Luminance.BLUE_COEFFICIENT * B
            )
        } catch (err) {
            throw Error(`Failed to get at Luminance: ${err}`)
        }
    }

    private static _getRelativeComponent(standardComponent: number): number {
        try {
            if (standardComponent <= Luminance.GAMMA_THRESHOLD) {
                return standardComponent / Luminance.LINEAR_DIVISOR
            }

            const numerator =
                (standardComponent + Luminance.GAMMA_OFFSET) /
                Luminance.GAMMA_DIVISOR

            return Math.pow(numerator, Luminance.GAMMA_EXPONENT)
        } catch (err) {
            throw Error(`Failed to getRelativeComponent at Luminance: ${err}`)
        }
    }
}
