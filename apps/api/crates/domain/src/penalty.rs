use chrono::{DateTime, Utc};
use serde::Serialize;
use uuid::Uuid;

#[derive(Debug, Clone, Serialize)]
pub struct Penalty {
    pub id: Uuid,
    pub rental_id: Uuid,
    pub amount: i64,
    pub reason: String,
    pub is_paid: bool,
    pub created_at: DateTime<Utc>,
}
