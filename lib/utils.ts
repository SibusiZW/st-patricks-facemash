export { cn } from "cn"

export const generateRandom = (max: number, min: number) => {
    return Math.floor(Math.random() * (max + min - 1)) + min;
}