import { applyDecorators } from "@nestjs/common"
import { IsEmail as ClassValidatorIsEmail } from "class-validator"

import { ToLowerCase } from "./to-lower-case.decorator.js"

export function IsEmail() {
  return applyDecorators(ToLowerCase(), ClassValidatorIsEmail())
}
