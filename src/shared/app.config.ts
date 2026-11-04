import "dotenv/config"

function getEnvOrThrow(name: string) {
  const value = process.env[name]
  if (value === undefined || value.trim() === "") throw new Error(`Specify the value for the variable ${name} in .env`)
  return value
}

function getPortOrThrow(name: string) {
  const value = Number(getEnvOrThrow(name))
  if (!Number.isInteger(value) || value < 1 || value > 65535)
    throw new Error(`The ${name} value in .env is specified incorrectly.`)
  return value
}

export const appConfig = {
  port: getPortOrThrow("PORT"),
  database: {
    host: getEnvOrThrow("DATABASE_HOST"),
    port: getPortOrThrow("DATABASE_PORT"),
    username: getEnvOrThrow("DATABASE_USERNAME"),
    password: getEnvOrThrow("DATABASE_PASSWORD"),
    name: getEnvOrThrow("DATABASE_NAME")
  },
  jwt: {
    access: {
      secret: getEnvOrThrow("JWT_ACCESS_SECRET"),
      ttlSec: 60 * 5 // 5 minutes
    },
    refresh: {
      secret: getEnvOrThrow("JWT_REFRESH_SECRET"),
      ttlSec: 60 * 60 * 24 * 30 // 30 days
    }
  },
  admin: {
    username: getEnvOrThrow("ADMIN_USERNAME"),
    email: getEnvOrThrow("ADMIN_EMAIL"),
    password: getEnvOrThrow("ADMIN_PASSWORD")
  }
}
