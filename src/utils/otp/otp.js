import { customAlphabet } from "nanoid";

export const CreateOtp = ({alphabet = "0123456",size = 6}={})=>{
    return customAlphabet(alphabet,size)()
}
