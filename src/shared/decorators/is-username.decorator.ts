import { applyDecorators } from "@nestjs/common"
import { IsString, Length } from "class-validator"

import { ToLowerCase } from "./to-lower-case.decorator.js"

export function IsUsername() {
  return applyDecorators(ToLowerCase(), IsString(), Length(3, 30))
}
