use async_trait::async_trait;
use kulmitala_common::AppError;
use kulmitala_domain::user::{PublicUser, User};
use uuid::Uuid;

#[derive(Debug, Clone)]
pub struct NewUser {
    pub name: String,
    pub email: String,
    pub password_hash: String,
    pub phone: Option<String>,
}

#[async_trait]
pub trait UserRepository: Send + Sync {
    async fn create(&self, input: NewUser) -> Result<PublicUser, AppError>;
    async fn find_by_email(&self, email: &str) -> Result<Option<User>, AppError>;
    async fn find_public(&self, id: Uuid) -> Result<Option<PublicUser>, AppError>;
}

pub trait PasswordHasher: Send + Sync {
    fn hash(&self, password: &str) -> Result<String, AppError>;
    fn verify(&self, password: &str, encoded: &str) -> Result<bool, AppError>;
}

pub trait TokenIssuer: Send + Sync {
    fn issue(&self, user_id: Uuid, role: &str) -> Result<String, AppError>;
}
