use axum::{extract::{Path, State}, routing::get, Json, Router};
use serde::Serialize;
use sqlx::FromRow;
use uuid::Uuid;
use kulmitala_common::AppError;
use crate::{middleware::error_handler::map_database_error, state::AppState};

#[derive(Serialize, FromRow)]
#[serde(rename_all="camelCase")]
struct CategoryResponse { id: Uuid, name: String, slug: String, description: Option<String> }

pub fn router() -> Router<AppState> { Router::new().route("/", get(list)).route("/{id}", get(detail)) }

async fn list(State(state): State<AppState>) -> Result<Json<Vec<CategoryResponse>>, AppError> {
    let rows = sqlx::query_as::<_, CategoryResponse>("SELECT id, name, slug, description FROM categories WHERE is_active = true ORDER BY name")
        .fetch_all(&state.pool).await.map_err(map_database_error)?;
    Ok(Json(rows))
}

async fn detail(State(state): State<AppState>, Path(id): Path<Uuid>) -> Result<Json<CategoryResponse>, AppError> {
    sqlx::query_as::<_, CategoryResponse>("SELECT id, name, slug, description FROM categories WHERE id = $1 AND is_active = true")
        .bind(id).fetch_optional(&state.pool).await.map_err(map_database_error)?.map(Json).ok_or(AppError::NotFound)
}
