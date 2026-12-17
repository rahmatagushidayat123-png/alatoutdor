use axum::{extract::FromRequestParts, http::request::Parts};
use kulmitala_common::AppError;
use super::AuthUser;
use crate::state::AppState;

#[derive(Debug, Clone)]
pub struct AdminUser(pub AuthUser);

impl FromRequestParts<AppState> for AdminUser {
    type Rejection = AppError;

    async fn from_request_parts(parts: &mut Parts, state: &AppState) -> Result<Self, Self::Rejection> {
        let user = AuthUser::from_request_parts(parts, state).await?;
        if user.role != "ADMIN" { return Err(AppError::Forbidden); }
        Ok(Self(user))
    }
}
