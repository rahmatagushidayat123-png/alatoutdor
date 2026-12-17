use axum::{extract::State, routing::get, Json, Router};
use serde::Deserialize;
use kulmitala_common::{validation::required_text, AppError};
use crate::{middleware::AuthUser, state::AppState};

pub fn router() -> Router<AppState> { Router::new().route("/me", get(super::auth::profile).patch(update_me)) }

#[derive(Deserialize)]
#[serde(deny_unknown_fields)]
struct UpdateProfile { name: Option<String>, phone: Option<String> }

async fn update_me(State(state): State<AppState>, user: AuthUser, Json(input): Json<UpdateProfile>) -> Result<Json<serde_json::Value>, AppError> {
    let name = input.name.map(|value| required_text(&value, "Nama", 2, 120)).transpose()?;
    let phone = input.phone.map(|value| required_text(&value, "Nomor telepon", 6, 32)).transpose()?;
    sqlx::query("UPDATE users SET name=COALESCE($2,name),phone=CASE WHEN $3 THEN $4 ELSE phone END,updated_at=now() WHERE id=$1")
        .bind(user.id).bind(name).bind(phone.is_some()).bind(phone).execute(&state.pool).await.map_err(super::super::middleware::error_handler::map_database_error)?;
    let profile = state.auth.profile(user.id).await?;
    Ok(Json(serde_json::json!({"user": profile})))
}
