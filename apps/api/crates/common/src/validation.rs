use crate::AppError;

pub fn required_text(value: &str, label: &str, min: usize, max: usize) -> Result<String, AppError> {
    let value = value.trim();
    let length = value.chars().count();
    if length < min || length > max {
        return Err(AppError::validation(format!(
            "{label} harus terdiri dari {min}–{max} karakter"
        )));
    }
    Ok(value.to_owned())
}

pub fn email(value: &str) -> Result<String, AppError> {
    let value = value.trim().to_lowercase();
    if value.len() > 254
        || value.split_once('@').is_none_or(|(name, domain)| {
            name.is_empty()
                || !domain.contains('.')
                || domain.starts_with('.')
                || domain.ends_with('.')
        })
    {
        return Err(AppError::validation("Format email tidak valid"));
    }
    Ok(value)
}

pub fn positive_quantity(value: i32) -> Result<i32, AppError> {
    if value < 1 {
        return Err(AppError::validation("Jumlah harus lebih dari 0"));
    }
    Ok(value)
}
