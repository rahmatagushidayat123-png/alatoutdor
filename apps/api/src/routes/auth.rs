use axum::{extract::State, http::StatusCode, routing::{get, post}, Json, Router};
use serde_json::json;
use kulmitala_application::dto::auth_dto::{LoginRequest, RegisterRequest};
use kulmitala_common::AppError;
use crate::{middleware::AuthUser, state::AppState};

pub fn router() -> Router<AppState> {
    Router::new().route("/register", post(register)).route("/login", post(login)).route("/profile", get(profile))
}

async fn register(State(state): State<AppState>, Json(input): Json<RegisterRequest>) -> Result<(StatusCode, Json<serde_json::Value>), AppError> {
    let (user, token) = state.auth.register(input).await?;
    Ok((StatusCode::CREATED, Json(json!({"user": user, "token": token}))))
}

async fn login(State(state): State<AppState>, Json(input): Json<LoginRequest>) -> Result<Json<serde_json::Value>, AppError> {
    let (user, token) = state.auth.login(input).await?;
    Ok(Json(json!({"user": user, "token": token})))
}

pub(crate) async fn profile(State(state): State<AppState>, user: AuthUser) -> Result<Json<serde_json::Value>, AppError> {
    let user = state.auth.profile(user.id).await?;
    Ok(Json(json!({"user": user})))
}
