use chrono::{DateTime, Utc};
use serde::Serialize;
use uuid::Uuid;

#[derive(Debug, Clone, Serialize)]
pub struct Payment {
    pub id: Uuid,
    pub rental_id: Uuid,
    pub amount: i64,
    pub method: String,
    pub status: String,
    pub external_reference: Option<String>,
    pub paid_at: Option<DateTime<Utc>>,
    pub created_at: DateTime<Utc>,
}
