use sqlx::{postgres::PgPoolOptions, PgPool};
use kulmitala_common::AppError;

pub async fn connect(database_url: &str, max_connections: u32) -> Result<PgPool, AppError> {
    PgPoolOptions::new()
        .max_connections(max_connections.clamp(1, 50))
        .connect(database_url)
        .await
        .map_err(|error| { tracing::error!(%error, "PostgreSQL connection failed"); AppError::internal() })
}

pub async fn migrate(pool: &PgPool) -> Result<(), AppError> {
    sqlx::migrate!("../../migrations")
        .run(pool)
        .await
        .map_err(|error| { tracing::error!(%error, "Database migration failed"); AppError::internal() })
}
