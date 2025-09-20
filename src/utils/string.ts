export class StringUtil {
    public static separatePerCharGroup(
        string: string,
        charGroupSize: number
    ): string[] {
        try {
            const regExp = new RegExp(`.{1,${charGroupSize}}`, "g")

            return string.match(regExp) || []
        } catch (err) {
            throw Error(`Failed to separatePerCharGroup at StringUtil: ${err}`)
        }
    }
}
