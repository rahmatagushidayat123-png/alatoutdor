use axum::{
    http::StatusCode,
    response::{IntoResponse, Response},
    Json,
};
use serde::Serialize;

#[derive(Debug, thiserror::Error)]
pub enum AppError {
    #[error("Data tidak valid: {0}")]
    Validation(String),
    #[error("Tidak terautentikasi")]
    Unauthorized,
    #[error("Akses ditolak")]
    Forbidden,
    #[error("Data tidak ditemukan")]
    NotFound,
    #[error("Konflik data: {0}")]
    Conflict(String),
    #[error("Permintaan terlalu sering")]
    TooManyRequests,
    #[error("Kesalahan internal")]
    Internal,
}

#[derive(Serialize)]
struct ErrorBody<'a> {
    message: &'a str,
    #[serde(skip_serializing_if = "Option::is_none")]
    code: Option<&'a str>,
}

impl AppError {
    pub fn validation(message: impl Into<String>) -> Self {
        Self::Validation(message.into())
    }
    pub fn conflict(message: impl Into<String>) -> Self {
        Self::Conflict(message.into())
    }
    pub fn internal() -> Self {
        Self::Internal
    }
}

impl IntoResponse for AppError {
    fn into_response(self) -> Response {
        let (status, code) = match &self {
            Self::Validation(_) => (StatusCode::BAD_REQUEST, "VALIDATION_ERROR"),
            Self::Unauthorized => (StatusCode::UNAUTHORIZED, "UNAUTHORIZED"),
            Self::Forbidden => (StatusCode::FORBIDDEN, "FORBIDDEN"),
            Self::NotFound => (StatusCode::NOT_FOUND, "NOT_FOUND"),
            Self::Conflict(_) => (StatusCode::CONFLICT, "CONFLICT"),
            Self::TooManyRequests => (StatusCode::TOO_MANY_REQUESTS, "RATE_LIMITED"),
            Self::Internal => (StatusCode::INTERNAL_SERVER_ERROR, "INTERNAL_ERROR"),
        };
        let message = match &self {
            Self::Validation(message) | Self::Conflict(message) => message.as_str(),
            Self::Unauthorized => "Email atau password salah",
            Self::Forbidden => "Akses ditolak",
            Self::NotFound => "Data tidak ditemukan",
            Self::TooManyRequests => "Terlalu banyak permintaan",
            Self::Internal => "Terjadi kesalahan pada server",
        };
        (
            status,
            Json(ErrorBody {
                message,
                code: Some(code),
            }),
        )
            .into_response()
    }
}
