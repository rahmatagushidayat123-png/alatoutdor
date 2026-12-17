use chrono::{DateTime, Utc};
use serde::Deserialize;
use uuid::Uuid;

#[derive(Debug, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct CreateRentalRequest {
    #[serde(alias = "startDate")]
    pub start_at: DateTime<Utc>,
    #[serde(alias = "endDate")]
    pub end_at: DateTime<Utc>,
    #[serde(alias = "paymentMethod")]
    pub payment_method: String,
    pub notes: Option<String>,
    pub promo_code: Option<String>,
    pub items: Vec<CreateRentalItemRequest>,
}

#[derive(Debug, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct CreateRentalItemRequest {
    #[serde(alias = "productId")]
    pub equipment_id: Uuid,
    pub quantity: i32,
}

#[derive(Debug, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct ChangeRentalStatusRequest {
    pub status: String,
}

#[derive(Debug, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct UploadPaymentProofRequest {
    pub payment_proof_url: String,
}
