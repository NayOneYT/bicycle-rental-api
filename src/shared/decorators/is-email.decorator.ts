import { applyDecorators } from "@nestjs/common"
import { ToLowerCase } from "./to-lower-case.decorator.js"
import { IsEmail as ClassValidatorIsEmail } from "class-validator"

export function IsEmail() {
  return applyDecorators(ToLowerCase(), ClassValidatorIsEmail())
}
