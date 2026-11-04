import { ValidationPipe } from "@nestjs/common"
import { NestFactory } from "@nestjs/core"
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger"

import { AppModule } from "./app.module.js"
import { appConfig } from "./shared/app.config.js"
import { ValidationError } from "./shared/errors/validation.error.js"

const SWAGGER_DESCRIPTION = `
<h2>REST API для сервиса проката велосипедов.</h2>
<h3>Авторизация:</h3>
<ol>
  <li>Перейдите к эндпоинту <b>POST /api/auth/login</b> и введите верные данные от нужного аккаунта;</li>
  <li>Скопируйте полученный accessToken;</li>
  <li>Нажмите на кнопку <b>Authorize</b>, расположенную справа после описания;</li>
  <li>Вставьте скопированный accessToken в поле Value открывшейся формы;</li>
  <li>Нажмите на кнопку <b>Authorize</b> в форме, после чего закройте ее.</li>
</ol>
<h3>Формат ошибок:</h3>
<pre>
{
  "statusCode": 404,
  "error": "Not Found",
  "message": "User not found",
  "details": null,
  "path": "/api/users/find-one?id=123",
  "timestamp": "2026-11-02T09:41:15.211Z"
}
</pre>
Подробности можно изучить в <a href="https://github.com/NayOneYT/modsen-bicycle-rental-app/blob/main/README.md">README проекта</a>.
`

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
    .setDescription(SWAGGER_DESCRIPTION)
    .addBearerAuth()
    .build()
  const document = SwaggerModule.createDocument(app, config)
  SwaggerModule.setup("api/docs", app, document)
  await app.listen(appConfig.port)
}
await bootstrap()
