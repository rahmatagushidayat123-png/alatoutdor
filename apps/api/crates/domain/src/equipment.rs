use chrono::{DateTime, Utc};
use serde::Serialize;
use uuid::Uuid;

#[derive(Debug, Clone, Serialize)]
pub struct Equipment {
    pub id: Uuid,
    pub name: String,
    pub slug: String,
    pub description: String,
    pub category_id: Uuid,
    pub category: Option<String>,
    pub image_url: Option<String>,
    pub is_active: bool,
    pub quantity: i32,
    pub available: i32,
    pub daily_price: i64,
    pub weekly_price: i64,
    pub monthly_price: i64,
    pub created_at: DateTime<Utc>,
}
