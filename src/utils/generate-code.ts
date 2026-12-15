import { nanoid } from "nanoid";

const generateCode = (): string => {
    return nanoid(7);
}

export default generateCode;