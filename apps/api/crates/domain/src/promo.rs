use chrono::{DateTime, Utc};
use serde::Serialize;
use uuid::Uuid;

#[derive(Debug, Clone, Serialize)]
pub struct Promo {
    pub id: Uuid,
    pub code: String,
    pub description: Option<String>,
    pub promo_type: String,
    pub value: i64,
    pub minimum_amount: i64,
    pub maximum_discount: Option<i64>,
    pub starts_at: DateTime<Utc>,
    pub expires_at: DateTime<Utc>,
    pub usage_limit: Option<i32>,
    pub usage_count: i32,
    pub is_active: bool,
}
