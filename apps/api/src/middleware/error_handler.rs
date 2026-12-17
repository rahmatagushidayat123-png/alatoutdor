use axum::{http::StatusCode, Json};
use serde_json::json;
use kulmitala_common::AppError;

pub fn map_database_error(error: sqlx::Error) -> AppError {
    if let sqlx::Error::Database(ref database_error) = error {
        match database_error.code().as_deref() {
            Some("23505") => return AppError::conflict("Data sudah terdaftar"),
            Some("23503") => return AppError::validation("Data terkait tidak ditemukan"),
            Some("23P01") => return AppError::conflict("Perlengkapan tidak tersedia pada tanggal tersebut"),
            _ => {}
        }
    }
    tracing::error!(%error, "Database request failed");
    AppError::internal()
}

pub fn unavailable() -> (StatusCode, Json<serde_json::Value>) {
    (StatusCode::NOT_IMPLEMENTED, Json(json!({"message":"Layanan ini belum dikonfigurasi"})))
}
