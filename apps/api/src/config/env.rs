use kulmitala_common::AppError;

#[derive(Debug, Clone)]
pub struct AppConfig {
    pub host: String,
    pub port: u16,
    pub database_url: String,
    pub jwt_secret: String,
    pub jwt_ttl_seconds: i64,
    pub cors_origins: Vec<String>,
}

impl AppConfig {
    pub fn from_env() -> Result<Self, AppError> {
        let database_url = required("DATABASE_URL")?;
        if !database_url.starts_with("postgres://") && !database_url.starts_with("postgresql://") {
            return Err(AppError::validation("DATABASE_URL harus menggunakan PostgreSQL"));
        }
        let jwt_secret = required("JWT_SECRET")?;
        if jwt_secret.len() < 32 || jwt_secret.to_lowercase().contains("replace-this") {
            return Err(AppError::validation("JWT_SECRET harus berupa rahasia acak dengan panjang minimal 32 byte"));
        }
        let port = std::env::var("PORT").unwrap_or_else(|_| "4000".to_owned()).parse::<u16>()
            .map_err(|_| AppError::validation("PORT tidak valid"))?;
        let jwt_ttl_seconds = std::env::var("JWT_TTL_SECONDS").unwrap_or_else(|_| "604800".to_owned()).parse::<i64>()
            .map_err(|_| AppError::validation("JWT_TTL_SECONDS tidak valid"))?;
        if !(60..=2_592_000).contains(&jwt_ttl_seconds) {
            return Err(AppError::validation("JWT_TTL_SECONDS harus berada di antara 60 dan 2592000"));
        }
        let cors_origins = std::env::var("CORS_ORIGINS").unwrap_or_else(|_| "http://localhost:5173,http://localhost:5175".to_owned())
            .split(',').map(str::trim).filter(|origin| !origin.is_empty()).map(ToOwned::to_owned).collect();
        Ok(Self { host: std::env::var("HOST").unwrap_or_else(|_| "127.0.0.1".to_owned()), port, database_url, jwt_secret, jwt_ttl_seconds, cors_origins })
    }
}

fn required(name: &str) -> Result<String, AppError> {
    std::env::var(name).ok().filter(|value| !value.trim().is_empty()).ok_or_else(|| AppError::validation(format!("Environment variable {name} wajib diisi")))
}
