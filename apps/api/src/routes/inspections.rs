use axum::{extract::State,routing::get,Json,Router};use kulmitala_common::AppError;use crate::{middleware::AdminUser,state::AppState};
pub fn router()->Router<AppState>{Router::new().route("/",get(list).post(create))}
async fn list(State(_s):State<AppState>,_admin:AdminUser)->Result<Json<Vec<serde_json::Value>>,AppError>{Ok(Json(Vec::new()))}
async fn create(State(_s):State<AppState>,_admin:AdminUser)->Result<Json<serde_json::Value>,AppError>{Err(AppError::validation("Payload inspeksi belum tersedia"))}
