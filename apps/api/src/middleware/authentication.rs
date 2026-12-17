use axum::{extract::FromRequestParts, http::{header::AUTHORIZATION, request::Parts}};
use kulmitala_common::AppError;
use uuid::Uuid;
use crate::{services::auth_service::JwtTokenIssuer, state::AppState};

#[derive(Debug, Clone)]
pub struct AuthUser { pub id: Uuid, pub role: String }

impl FromRequestParts<AppState> for AuthUser {
    type Rejection = AppError;

    async fn from_request_parts(parts: &mut Parts, state: &AppState) -> Result<Self, Self::Rejection> {
        let value = parts.headers.get(AUTHORIZATION).and_then(|value| value.to_str().ok()).ok_or(AppError::Unauthorized)?;
        let token = value.strip_prefix("Bearer ").ok_or(AppError::Unauthorized)?;
        let issuer = JwtTokenIssuer::new(state.config.jwt_secret.clone(), state.config.jwt_ttl_seconds);
        let claims = issuer.decode_token(token)?;
        let id = Uuid::parse_str(&claims.sub).map_err(|_| AppError::Unauthorized)?;
        Ok(Self { id, role: claims.role })
    }
}
