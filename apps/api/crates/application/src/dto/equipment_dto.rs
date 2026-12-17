use serde::Deserialize;
use uuid::Uuid;

#[derive(Debug, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct CreateEquipmentRequest {
    pub name: String,
    pub description: String,
    pub category_id: Uuid,
    pub image_url: Option<String>,
    pub quantity: i32,
    pub daily_price: i64,
    pub weekly_price: i64,
    pub monthly_price: i64,
}

#[derive(Debug, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct UpdateEquipmentRequest {
    pub name: Option<String>,
    pub description: Option<String>,
    pub category_id: Option<Uuid>,
    pub image_url: Option<String>,
    pub is_active: Option<bool>,
    pub quantity: Option<i32>,
    pub daily_price: Option<i64>,
    pub weekly_price: Option<i64>,
    pub monthly_price: Option<i64>,
}
