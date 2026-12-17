use axum::{extract::State, Json};
use serde::Serialize;
use crate::state::AppState;

#[derive(Serialize)]
pub struct HealthResponse { pub status: &'static str, pub service: &'static str, pub database: &'static str }

pub async fn health(State(state): State<AppState>) -> Json<HealthResponse> {
    let database = if sqlx::query_scalar::<_, i32>("SELECT 1").fetch_one(&state.pool).await.is_ok() { "connected" } else { "disconnected" };
    Json(HealthResponse { status: if database == "connected" { "ok" } else { "degraded" }, service: "kulmitala-api", database })
}
