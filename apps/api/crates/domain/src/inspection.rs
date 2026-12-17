use chrono::{DateTime, Utc};
use serde::Serialize;
use uuid::Uuid;

#[derive(Debug, Clone, Serialize)]
pub struct Inspection {
    pub id: Uuid,
    pub rental_id: Uuid,
    pub performed_by: Uuid,
    pub inspection_type: String,
    pub notes: Option<String>,
    pub created_at: DateTime<Utc>,
}
