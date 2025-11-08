export default class ErrorRepository {
    constructor() {
        this.errorMap = new Map();
    };

    searchError(code, text) {
        if (typeof code !== "number") {
            throw new Error("The key must be a number");
        }
        this.errorMap.set(code, text);
    }

    translate(code) {
        return this.errorMap.has(code)
            ? this.errorMap.get(code)
            : "Unknown error";
    }
}