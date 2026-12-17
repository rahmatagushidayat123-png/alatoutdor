use async_trait::async_trait;
use chrono::{DateTime, Utc};
use sqlx::{FromRow, PgPool};
use uuid::Uuid;
use kulmitala_application::ports::{NewUser, UserRepository};
use kulmitala_common::AppError;
use kulmitala_domain::user::{PublicUser, User};

#[derive(FromRow)]
struct UserRow { id: Uuid, name: String, email: String, password_hash: String, phone: Option<String>, role: String, created_at: DateTime<Utc>, updated_at: DateTime<Utc> }

#[derive(FromRow)]
struct PublicUserRow { id: Uuid, name: String, email: String, phone: Option<String>, address: Option<String>, role: String }

impl From<UserRow> for User {
    fn from(row: UserRow) -> Self { Self { id: row.id, name: row.name, email: row.email, password_hash: row.password_hash, phone: row.phone, role: row.role, created_at: row.created_at, updated_at: row.updated_at } }
}

impl From<PublicUserRow> for PublicUser {
    fn from(row: PublicUserRow) -> Self { Self { id: row.id, name: row.name, email: row.email, phone: row.phone, address: row.address, role: row.role } }
}

#[derive(Clone)]
pub struct PgUserRepository { pool: PgPool }

impl PgUserRepository { pub fn new(pool: PgPool) -> Self { Self { pool } } }

#[async_trait]
impl UserRepository for PgUserRepository {
    async fn create(&self, input: NewUser) -> Result<PublicUser, AppError> {
        let row = sqlx::query_as::<_, PublicUserRow>(
            "INSERT INTO users (name, email, password_hash, phone) VALUES ($1, $2, $3, $4) RETURNING id, name, email, phone, NULL::text AS address, role"
        ).bind(input.name).bind(input.email).bind(input.password_hash).bind(input.phone).fetch_one(&self.pool).await.map_err(|error| {
            if let sqlx::Error::Database(db_error) = &error { if db_error.code().as_deref() == Some("23505") { return AppError::conflict("Email sudah terdaftar"); } }
            tracing::error!(%error, "Failed to create user"); AppError::internal()
        })?;
        Ok(row.into())
    }

    async fn find_by_email(&self, email: &str) -> Result<Option<User>, AppError> {
        let row = sqlx::query_as::<_, UserRow>("SELECT id, name, email, password_hash, phone, role, created_at, updated_at FROM users WHERE email = $1")
            .bind(email).fetch_optional(&self.pool).await.map_err(|error| { tracing::error!(%error, "Failed to find user by email"); AppError::internal() })?;
        Ok(row.map(Into::into))
    }

    async fn find_public(&self, id: Uuid) -> Result<Option<PublicUser>, AppError> {
        let row = sqlx::query_as::<_, PublicUserRow>(
            "SELECT u.id, u.name, u.email, u.phone, (SELECT CONCAT_WS(', ', a.street, a.district, a.city, a.province) FROM addresses a WHERE a.user_id = u.id AND a.is_default LIMIT 1) AS address, u.role FROM users u WHERE u.id = $1"
        ).bind(id).fetch_optional(&self.pool).await.map_err(|error| { tracing::error!(%error, "Failed to find public user"); AppError::internal() })?;
        Ok(row.map(Into::into))
    }
}
