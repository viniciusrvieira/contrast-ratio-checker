import { Luminance, RGB } from "../index"

export class ContrastRatio {
    public static getByLuminance(l1: number, l2: number): number {
        try {
            const preventZeroDivisions = 0.05 // As per WCAG guidelines

            const L1 = Math.max(l1, l2)
            const L2 = Math.min(l1, l2)

            return (L1 + preventZeroDivisions) / (L2 + preventZeroDivisions)
        } catch (err) {
            throw Error(`Failed to getByLuminance at ConstrastRatio: ${err}`)
        }
    }

    public static getByRgb(rgb1: any, rgb2: any): number {
        try {
            const l1 = Luminance.get(rgb1)
            const l2 = Luminance.get(rgb2)

            return this.getByLuminance(l1, l2)
        } catch (err) {
            throw new Error(`Failed to getByRgb at ContrastRatio: ${err}`)
        }
    }

    public static getByHex(hex1: string, hex2: string): number {
        try {
            const rgb1 = RGB.getFromHex(hex1)
            const rgb2 = RGB.getFromHex(hex2)

            return this.getByRgb(rgb1, rgb2)
        } catch (err) {
            throw new Error(`Failed to getByHex at ContrastRatio: ${err}`)
        }
    }
}
