import { NestFactory } from "@nestjs/core"
import { AppModule } from "./app.module.js"
import { ValidationPipe } from "@nestjs/common"
import { ValidationError } from "./shared/errors/validation.error.js"
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger"

async function bootstrap() {
  const app = await NestFactory.create(AppModule)
  app.setGlobalPrefix("api")
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      exceptionFactory: (errors) => {
        throw new ValidationError(errors)
      }
    })
  )
  const config = new DocumentBuilder()
    .setTitle("Bicycle Rental API")
    // TODO: make the description informative
    .setDescription("API Description")
    .addBearerAuth()
    .build()
  const document = SwaggerModule.createDocument(app, config)
  SwaggerModule.setup("api/docs", app, document)
  await app.listen(process.env.PORT ?? 3000)
}
await bootstrap()
