import { ApiParam } from "@nestjs/swagger"

export function ApiParamId(description: string) {
  return ApiParam({
    name: "id",
    example: 1,
    description,
    schema: {
      type: "number",
      format: "int32",
      minimum: 1
    }
  })
}
