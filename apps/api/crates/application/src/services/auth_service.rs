use crate::{
    dto::auth_dto::{LoginRequest, RegisterRequest},
    ports::{NewUser, PasswordHasher, TokenIssuer, UserRepository},
};
use kulmitala_common::{validation, AppError};
use kulmitala_domain::user::PublicUser;
use std::sync::Arc;

pub struct AuthService<R, H, T> {
    users: Arc<R>,
    passwords: Arc<H>,
    tokens: Arc<T>,
}

impl<R, H, T> AuthService<R, H, T>
where
    R: UserRepository,
    H: PasswordHasher,
    T: TokenIssuer,
{
    pub fn new(users: Arc<R>, passwords: Arc<H>, tokens: Arc<T>) -> Self {
        Self {
            users,
            passwords,
            tokens,
        }
    }

    pub async fn register(&self, input: RegisterRequest) -> Result<(PublicUser, String), AppError> {
        let name = validation::required_text(&input.name, "Nama", 2, 120)?;
        let email = validation::email(&input.email)?;
        validate_password(&input.password)?;
        let phone = input
            .phone
            .map(|value| value.trim().to_owned())
            .filter(|value| !value.is_empty());
        if self.users.find_by_email(&email).await?.is_some() {
            return Err(AppError::conflict("Email sudah terdaftar"));
        }
        let password_hash = self.passwords.hash(&input.password)?;
        let user = self
            .users
            .create(NewUser {
                name,
                email,
                password_hash,
                phone,
            })
            .await?;
        let token = self.tokens.issue(user.id, &user.role)?;
        Ok((user, token))
    }

    pub async fn login(&self, input: LoginRequest) -> Result<(PublicUser, String), AppError> {
        let email = validation::email(&input.email)?;
        if input.password.is_empty() || input.password.len() > 128 {
            return Err(AppError::Unauthorized);
        }
        let Some(user) = self.users.find_by_email(&email).await? else {
            return Err(AppError::Unauthorized);
        };
        if !self
            .passwords
            .verify(&input.password, &user.password_hash)?
        {
            return Err(AppError::Unauthorized);
        }
        let public = self
            .users
            .find_public(user.id)
            .await?
            .ok_or(AppError::Unauthorized)?;
        let token = self.tokens.issue(public.id, &public.role)?;
        Ok((public, token))
    }

    pub async fn profile(&self, user_id: uuid::Uuid) -> Result<PublicUser, AppError> {
        self.users
            .find_public(user_id)
            .await?
            .ok_or(AppError::NotFound)
    }
}

fn validate_password(password: &str) -> Result<(), AppError> {
    if password.len() < 8 || password.len() > 128 || password.chars().any(char::is_control) {
        return Err(AppError::validation("Kata sandi harus 8–128 karakter"));
    }
    Ok(())
}
