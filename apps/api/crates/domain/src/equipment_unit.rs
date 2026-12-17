use chrono::{DateTime, Utc};
use serde::Serialize;
use uuid::Uuid;

#[derive(Debug, Clone, Serialize)]
pub struct EquipmentUnit {
    pub id: Uuid,
    pub equipment_id: Uuid,
    pub unit_code: String,
    pub condition: String,
    pub is_active: bool,
    pub created_at: DateTime<Utc>,
}
