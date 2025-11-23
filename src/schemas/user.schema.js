import * as z from "zod"
import { email } from "../constants/validation.js"

const userSchema = z.object({
    email: z
        .string()
        .regex(
            email.value,
            email.message
        )

})
export default userSchema;