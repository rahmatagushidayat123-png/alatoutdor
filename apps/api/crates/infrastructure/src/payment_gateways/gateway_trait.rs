use async_trait::async_trait;
use kulmitala_common::AppError;

#[derive(Debug, Clone)]
pub struct CreateCharge { pub reference: String, pub amount: i64, pub customer_email: String, pub callback_url: Option<String> }

#[derive(Debug, Clone)]
pub struct GatewayPayment { pub provider_reference: String, pub checkout_url: Option<String>, pub raw_response: serde_json::Value }

#[async_trait]
pub trait PaymentGateway: Send + Sync {
    fn name(&self) -> &'static str;
    async fn create_charge(&self, charge: CreateCharge) -> Result<GatewayPayment, AppError>;
    async fn verify_webhook(&self, headers: &[(String, String)], body: &[u8]) -> Result<serde_json::Value, AppError>;
    async fn refund(&self, reference: &str, amount: i64) -> Result<(), AppError>;
}
