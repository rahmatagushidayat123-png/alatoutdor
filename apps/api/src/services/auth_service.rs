use argon2::{password_hash::{rand_core::OsRng, PasswordHash, PasswordHasher, PasswordVerifier, SaltString}, Argon2};
use kulmitala_application::ports::{PasswordHasher as PasswordHasherPort, TokenIssuer};
use kulmitala_common::AppError;
use jsonwebtoken::{decode, encode, DecodingKey, EncodingKey, Header, Validation};
use serde::{Deserialize, Serialize};
use uuid::Uuid;

pub struct BcryptPasswordHasher;

impl PasswordHasherPort for BcryptPasswordHasher {
    fn hash(&self, password: &str) -> Result<String, AppError> {
        if password.len() > 128 || password.chars().any(char::is_control) { return Err(AppError::validation("Kata sandi tidak valid")); }
        let salt = SaltString::generate(&mut OsRng);
        Argon2::default().hash_password(password.as_bytes(), &salt)
            .map(|hash| hash.to_string()).map_err(|error| { tracing::error!(%error, "Password hashing failed"); AppError::internal() })
    }

    fn verify(&self, password: &str, encoded: &str) -> Result<bool, AppError> {
        if let Ok(hash) = PasswordHash::new(encoded) {
            return Ok(Argon2::default().verify_password(password.as_bytes(), &hash).is_ok());
        }
        // Accept existing bcrypt hashes during migration from the previous Node API.
        Ok(bcrypt::verify(password, encoded).unwrap_or(false))
    }
}

#[derive(Debug, Serialize, Deserialize)]
pub struct Claims { pub sub: String, pub role: String, pub iat: usize, pub exp: usize }

#[derive(Clone)]
pub struct JwtTokenIssuer { secret: String, ttl_seconds: i64 }

impl JwtTokenIssuer {
    pub fn new(secret: String, ttl_seconds: i64) -> Self { Self { secret, ttl_seconds } }

    pub fn decode_token(&self, token: &str) -> Result<Claims, AppError> {
        decode::<Claims>(token, &DecodingKey::from_secret(self.secret.as_bytes()), &Validation::default())
            .map(|data| data.claims).map_err(|_| AppError::Unauthorized)
    }
}

impl TokenIssuer for JwtTokenIssuer {
    fn issue(&self, user_id: Uuid, role: &str) -> Result<String, AppError> {
        let now = chrono::Utc::now().timestamp().max(0) as usize;
        let claims = Claims { sub: user_id.to_string(), role: role.to_owned(), iat: now, exp: (now as i64 + self.ttl_seconds) as usize };
        encode(&Header::default(), &claims, &EncodingKey::from_secret(self.secret.as_bytes()))
            .map_err(|error| { tracing::error!(%error, "JWT signing failed"); AppError::internal() })
    }
}
