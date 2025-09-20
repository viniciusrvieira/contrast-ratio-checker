import { RGB as RGBType } from "../../types"

import { Hex } from "../index"

export class RGB {
    public static getFromHex(hex: string): RGBType {
        try {
            const hexParts = Hex.getParts(hex)

            return hexParts.reduce(this._getRGBFromHexParts, {})
        } catch (err) {
            throw Error(`Failed to convertHexToRgb at RGB: ${err}`)
        }
    }

    private static _getRGBFromHexParts(
        acc: any,
        part: string,
        index: number
    ): any {
        try {
            if (index > 2) return acc

            const decimal = parseInt(part, 16)

            const rgbColorNamesByIdx = ["red", "green", "blue"]

            const rgbColorName = rgbColorNamesByIdx[index]

            return { ...acc, [rgbColorName]: decimal }
        } catch (err) {
            throw Error(`Failed to convertHexToRgb at RGB: ${err}`)
        }
    }
}
