use async_trait::async_trait;
use kulmitala_common::AppError;
use super::gateway_trait::{CreateCharge, GatewayPayment, PaymentGateway};

#[derive(Debug, Default, Clone)]
pub struct ManualPaymentGateway;

#[async_trait]
impl PaymentGateway for ManualPaymentGateway {
    fn name(&self) -> &'static str { "MANUAL" }

    async fn create_charge(&self, charge: CreateCharge) -> Result<GatewayPayment, AppError> {
        Ok(GatewayPayment { provider_reference: charge.reference.clone(), checkout_url: None, raw_response: serde_json::json!({ "provider": "MANUAL", "reference": charge.reference, "amount": charge.amount, "customer_email": charge.customer_email }) })
    }

    async fn verify_webhook(&self, _headers: &[(String, String)], _body: &[u8]) -> Result<serde_json::Value, AppError> {
        Err(AppError::Forbidden)
    }

    async fn refund(&self, _reference: &str, _amount: i64) -> Result<(), AppError> { Ok(()) }
}
