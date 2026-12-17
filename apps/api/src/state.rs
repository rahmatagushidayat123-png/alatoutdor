use std::sync::Arc;
use sqlx::PgPool;
use kulmitala_application::services::AuthService;
use kulmitala_infrastructure::{payment_gateways::{ManualPaymentGateway, PaymentGateway}, repositories::PgUserRepository};
use crate::config::AppConfig;
use crate::services::auth_service::{BcryptPasswordHasher, JwtTokenIssuer};

pub type AppAuthService = AuthService<PgUserRepository, BcryptPasswordHasher, JwtTokenIssuer>;

#[derive(Clone)]
pub struct AppState {
    pub pool: PgPool,
    pub config: Arc<AppConfig>,
    pub auth: Arc<AppAuthService>,
    pub payment_gateway: Arc<dyn PaymentGateway>,
}

impl AppState {
    pub fn new(pool: PgPool, config: AppConfig) -> Self {
        let config = Arc::new(config);
        let repository = Arc::new(PgUserRepository::new(pool.clone()));
        let hasher = Arc::new(BcryptPasswordHasher);
        let tokens = Arc::new(JwtTokenIssuer::new(config.jwt_secret.clone(), config.jwt_ttl_seconds));
        let auth = Arc::new(AuthService::new(repository, hasher, tokens));
        let payment_gateway: Arc<dyn PaymentGateway> = Arc::new(ManualPaymentGateway);
        Self { pool, config, auth, payment_gateway }
    }
}
