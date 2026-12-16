import "dotenv/config";

const required = (name: string, fallback?: string) => {
  const value = process.env[name] ?? fallback;
  if (!value) throw new Error(`Environment variable ${name} is required`);
  return value;
};

export const env = {
  port: Number(process.env.PORT ?? 4000),
  databaseUrl: required("DATABASE_URL", "mysql://root:password@localhost:3306/PENYEWAAN_OUTDOOR"),
  jwtSecret: required("JWT_SECRET", "development-only-secret"),
  corsOrigins: (process.env.CORS_ORIGIN ?? "http://localhost:5173,http://localhost:5175").split(",").map((origin) => origin.trim()).filter(Boolean),
};
