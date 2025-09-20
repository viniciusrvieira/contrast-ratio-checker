import { StringUtil } from "../../utils"

export class Hex {
    public static isValid(hex: string): Boolean {
        try {
            const hexRegExp = /^#(([0-9a-f]{3})|([0-9a-f]{6}))$/gi

            return hexRegExp.test(hex)
        } catch (err) {
            throw Error(`Failed to isValid at Hex: ${err}`)
        }
    }

    public static getFullValue(hex: string): string {
        try {
            if (hex.length === 6) return hex

            return hex
                .split("")
                .map((char) => `${char}${char}`)
                .join("")
        } catch (err) {
            throw Error(`Failed to getFullValue at Hex: ${err}`)
        }
    }

    public static getParts(hex: string): string[] {
        try {
            if (!Hex.isValid(hex)) {
                throw Error("Invalid hexadecimal string")
            }

            const hexadecimal = hex.slice(1)

            const fullHex = Hex.getFullValue(hexadecimal)

            return StringUtil.separatePerCharGroup(fullHex, 2)
        } catch (err) {
            throw Error(`Failed to getParts at Hex: ${err}`)
        }
    }
}
