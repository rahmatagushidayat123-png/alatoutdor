use axum::{extract::State,routing::{get,patch},Json,Router};use serde_json::Value;use uuid::Uuid;use kulmitala_common::AppError;use crate::{middleware::AdminUser,state::AppState};
pub fn router()->Router<AppState>{Router::new().route("/",get(list).post(create)).route("/{id}/decision",patch(decide))}
async fn list(State(_s):State<AppState>,_admin:AdminUser)->Result<Json<Vec<Value>>,AppError>{Ok(Json(Vec::new()))}
async fn create(State(_s):State<AppState>)->Result<Json<Value>,AppError>{Err(AppError::validation("Refund harus diajukan oleh pemilik pembayaran"))}
async fn decide(State(_s):State<AppState>,_admin:AdminUser,axum::extract::Path(_id):axum::extract::Path<Uuid>)->Result<Json<Value>,AppError>{Err(AppError::validation("Keputusan refund memerlukan status APPROVED atau REJECTED"))}
