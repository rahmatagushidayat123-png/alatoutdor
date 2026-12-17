use axum::{extract::{Path, Query, State}, http::StatusCode, routing::get, Json, Router};
use chrono::{DateTime, Utc};
use serde::Deserialize;
use serde_json::{json, Value};
use sqlx::{FromRow, Row};
use uuid::Uuid;
use kulmitala_common::{pagination::{Paginated, PaginationQuery}, AppError};
use crate::{middleware::{error_handler::map_database_error, AdminUser}, state::AppState};

#[derive(Debug, FromRow)]
pub(crate) struct EquipmentRow { pub id: Uuid, pub name: String, pub slug: String, pub description: String, pub category_id: Uuid, pub category: String, pub image_url: Option<String>, pub is_active: bool, pub quantity: i64, pub available: i64, pub daily: i64, pub weekly: i64, pub monthly: i64, pub created_at: DateTime<Utc> }

#[derive(Debug, Deserialize)]
#[serde(deny_unknown_fields)]
struct EquipmentInput {
    name: String,
    #[serde(default)] description: String,
    #[serde(default, alias="categoryId")] category_id: Option<Uuid>,
    #[serde(default)] category: Option<String>,
    #[serde(default, alias="imageUrl")] image_url: Option<String>,
    #[serde(default="default_quantity")] quantity: i32,
    #[serde(alias="daily", alias="dailyPrice")] daily_price: i64,
    #[serde(default, alias="weekly", alias="weeklyPrice")] weekly_price: Option<i64>,
    #[serde(default, alias="monthly", alias="monthlyPrice")] monthly_price: Option<i64>,
    #[serde(default, alias="isActive")] is_active: Option<bool>,
}
fn default_quantity() -> i32 { 0 }

#[derive(Debug, Deserialize)]
struct ListQuery { category: Option<String>, #[serde(flatten)] pagination: PaginationQuery }

pub fn router() -> Router<AppState> { Router::new().route("/", get(list).post(create)).route("/{id}", get(detail).put(update).delete(remove)) }
pub fn compat_router() -> Router<AppState> { Router::new().route("/", get(list_compat).post(create)).route("/{id}", get(detail).put(update).delete(remove)) }

async fn list_compat(State(state): State<AppState>, Query(query): Query<ListQuery>) -> Result<Json<Value>, AppError> {
    let Json(result) = list(State(state), Query(query)).await?;
    Ok(Json(result.get("items").cloned().unwrap_or_else(|| json!([]))))
}

async fn list(State(state): State<AppState>, Query(query): Query<ListQuery>) -> Result<Json<Value>, AppError> {
    let page = query.pagination.normalized();
    let category = query.category;
    let count: i64 = sqlx::query_scalar("SELECT COUNT(*) FROM equipments e JOIN categories c ON c.id=e.category_id WHERE e.is_active=true AND ($1::text IS NULL OR c.slug=$1 OR c.name=$1)")
        .bind(category.as_deref()).fetch_one(&state.pool).await.map_err(map_database_error)?;
    let rows = sqlx::query_as::<_, EquipmentRow>("SELECT e.id,e.name,e.slug,e.description,e.category_id,c.name AS category,e.image_url,e.is_active,COUNT(DISTINCT u.id)::bigint AS quantity,COUNT(DISTINCT u.id) FILTER (WHERE u.is_active AND u.condition NOT IN ('RETIRED','DAMAGED','NEEDS_REPAIR') AND NOT EXISTS (SELECT 1 FROM unit_reservations r JOIN rental_items ri ON ri.id=r.rental_item_id JOIN rentals rr ON rr.id=ri.rental_id WHERE r.equipment_unit_id=u.id AND r.is_active AND rr.status NOT IN ('CANCELLED','RETURNED')))::bigint AS available,COALESCE(p.daily,0)::bigint AS daily,COALESCE(p.weekly,0)::bigint AS weekly,COALESCE(p.monthly,0)::bigint AS monthly,e.created_at FROM equipments e JOIN categories c ON c.id=e.category_id LEFT JOIN equipment_units u ON u.equipment_id=e.id LEFT JOIN equipment_prices p ON p.equipment_id=e.id WHERE e.is_active=true AND ($1::text IS NULL OR c.slug=$1 OR c.name=$1) GROUP BY e.id,c.name,p.daily,p.weekly,p.monthly ORDER BY e.created_at DESC LIMIT $2 OFFSET $3")
        .bind(category.as_deref()).bind(page.limit_i64()).bind(page.offset()).fetch_all(&state.pool).await.map_err(map_database_error)?;
    let items: Vec<Value> = rows.into_iter().map(|row| equipment_json(row, false)).collect();
    Ok(Json(serde_json::to_value(Paginated::new(items, page, count)).unwrap_or_else(|_| json!({"items":[]}))))
}

async fn detail(State(state): State<AppState>, Path(id): Path<Uuid>) -> Result<Json<Value>, AppError> {
    let row = sqlx::query_as::<_, EquipmentRow>("SELECT e.id,e.name,e.slug,e.description,e.category_id,c.name AS category,e.image_url,e.is_active,COUNT(DISTINCT u.id)::bigint AS quantity,COUNT(DISTINCT u.id) FILTER (WHERE u.is_active AND u.condition NOT IN ('RETIRED','DAMAGED','NEEDS_REPAIR') AND NOT EXISTS (SELECT 1 FROM unit_reservations r JOIN rental_items ri ON ri.id=r.rental_item_id JOIN rentals rr ON rr.id=ri.rental_id WHERE r.equipment_unit_id=u.id AND r.is_active AND rr.status NOT IN ('CANCELLED','RETURNED')))::bigint AS available,COALESCE(p.daily,0)::bigint AS daily,COALESCE(p.weekly,0)::bigint AS weekly,COALESCE(p.monthly,0)::bigint AS monthly,e.created_at FROM equipments e JOIN categories c ON c.id=e.category_id LEFT JOIN equipment_units u ON u.equipment_id=e.id LEFT JOIN equipment_prices p ON p.equipment_id=e.id WHERE e.id=$1 GROUP BY e.id,c.name,p.daily,p.weekly,p.monthly")
        .bind(id).fetch_optional(&state.pool).await.map_err(map_database_error)?.ok_or(AppError::NotFound)?;
    let reviews = sqlx::query("SELECT r.id,r.rating,r.comment,r.created_at,u.name AS user_name FROM reviews r JOIN users u ON u.id=r.user_id WHERE r.equipment_id=$1 ORDER BY r.created_at DESC LIMIT 30").bind(id).fetch_all(&state.pool).await.map_err(map_database_error)?;
    let review_values: Vec<Value> = reviews.into_iter().map(|row| json!({"id":row.get::<Uuid,_>("id"),"rating":row.get::<i16,_>("rating"),"comment":row.get::<Option<String>,_>("comment"),"createdAt":row.get::<DateTime<Utc>,_>("created_at"),"user":{"name":row.get::<String,_>("user_name")}})).collect();
    let mut value = equipment_json(row, false);
    value["reviews"] = json!(review_values);
    Ok(Json(value))
}

async fn create(State(state): State<AppState>, _admin: AdminUser, Json(input): Json<EquipmentInput>) -> Result<(StatusCode, Json<Value>), AppError> {
    let name = clean_text(&input.name, "Nama perlengkapan", 2, 160)?;
    let quantity = input.quantity;
    validate_prices(input.daily_price, input.weekly_price.unwrap_or(input.daily_price.saturating_mul(7)), input.monthly_price.unwrap_or(input.daily_price.saturating_mul(30)))?;
    if !(0..=500).contains(&quantity) { return Err(AppError::validation("Stok harus berada antara 0 dan 500")); }
    let mut tx = state.pool.begin().await.map_err(map_database_error)?;
    let category_id = resolve_category(&mut tx, input.category_id, input.category.as_deref().unwrap_or("Aksesoris")).await?;
    let slug = format!("{}-{}", kulmitala_common::utils::slugify(&name), Uuid::new_v4().simple());
    let id: Uuid = sqlx::query_scalar("INSERT INTO equipments(name,slug,description,category_id,image_url) VALUES($1,$2,$3,$4,$5) RETURNING id")
        .bind(&name).bind(slug).bind(input.description.trim()).bind(category_id).bind(input.image_url.as_deref()).fetch_one(&mut *tx).await.map_err(map_database_error)?;
    sqlx::query("INSERT INTO equipment_prices(equipment_id,daily,weekly,monthly) VALUES($1,$2,$3,$4)").bind(id).bind(input.daily_price).bind(input.weekly_price.unwrap_or(input.daily_price.saturating_mul(7))).bind(input.monthly_price.unwrap_or(input.daily_price.saturating_mul(30))).execute(&mut *tx).await.map_err(map_database_error)?;
    for index in 1..=quantity { sqlx::query("INSERT INTO equipment_units(equipment_id,unit_code) VALUES($1,$2)").bind(id).bind(format!("{}-{index:03}", slugify_short(&name))).execute(&mut *tx).await.map_err(map_database_error)?; }
    tx.commit().await.map_err(map_database_error)?;
    let row = load_equipment(&state, id).await?;
    Ok((StatusCode::CREATED, Json(equipment_json(row, false))))
}

async fn update(State(state): State<AppState>, _admin: AdminUser, Path(id): Path<Uuid>, Json(input): Json<EquipmentInput>) -> Result<Json<Value>, AppError> {
    let existing = load_equipment(&state, id).await?;
    let name = clean_text(&input.name, "Nama perlengkapan", 2, 160)?;
    let description = input.description.trim().to_owned();
    let quantity = input.quantity;
    validate_prices(input.daily_price, input.weekly_price.unwrap_or(input.daily_price.saturating_mul(7)), input.monthly_price.unwrap_or(input.daily_price.saturating_mul(30)))?;
    if !(0..=500).contains(&quantity) { return Err(AppError::validation("Stok harus berada antara 0 dan 500")); }
    let mut tx=state.pool.begin().await.map_err(map_database_error)?;
    let category_id = if input.category_id.is_some() || input.category.is_some() { resolve_category(&mut tx, input.category_id, input.category.as_deref().unwrap_or("Aksesoris")).await? } else { existing.category_id };
    sqlx::query("UPDATE equipments SET name=$2,description=$3,category_id=$4,image_url=$5,is_active=$6,updated_at=now() WHERE id=$1").bind(id).bind(name.clone()).bind(description).bind(category_id).bind(input.image_url.as_deref()).bind(input.is_active.unwrap_or(existing.is_active)).execute(&mut *tx).await.map_err(map_database_error)?;
    sqlx::query("UPDATE equipment_prices SET daily=$2,weekly=$3,monthly=$4,updated_at=now() WHERE equipment_id=$1").bind(id).bind(input.daily_price).bind(input.weekly_price.unwrap_or(input.daily_price.saturating_mul(7))).bind(input.monthly_price.unwrap_or(input.daily_price.saturating_mul(30))).execute(&mut *tx).await.map_err(map_database_error)?;
    let current: i64=sqlx::query_scalar("SELECT COUNT(*) FROM equipment_units WHERE equipment_id=$1").bind(id).fetch_one(&mut *tx).await.map_err(map_database_error)?;
    if i64::from(quantity)>current { for index in (current+1)..=i64::from(quantity) { sqlx::query("INSERT INTO equipment_units(equipment_id,unit_code) VALUES($1,$2)").bind(id).bind(format!("{}-{index:03}",slugify_short(&name))).execute(&mut *tx).await.map_err(map_database_error)?; } }
    else if i64::from(quantity)<current {
        let remove = current-i64::from(quantity);
        let removed=sqlx::query("WITH candidates AS (SELECT u.id FROM equipment_units u WHERE u.equipment_id=$1 AND u.is_active AND NOT EXISTS(SELECT 1 FROM unit_reservations r JOIN rental_items ri ON ri.id=r.rental_item_id JOIN rentals rr ON rr.id=ri.rental_id WHERE r.equipment_unit_id=u.id AND r.is_active AND rr.status NOT IN('CANCELLED','RETURNED')) ORDER BY u.created_at DESC LIMIT $2 FOR UPDATE) UPDATE equipment_units u SET is_active=false,condition='RETIRED',updated_at=now() FROM candidates c WHERE u.id=c.id")
            .bind(id).bind(remove).execute(&mut *tx).await.map_err(map_database_error)?;
        if removed.rows_affected() as i64 != remove { return Err(AppError::conflict("Sebagian unit sedang disewa dan tidak dapat dihapus dari stok")); }
    }
    tx.commit().await.map_err(map_database_error)?;
    Ok(Json(equipment_json(load_equipment(&state,id).await?,false)))
}

async fn remove(State(state): State<AppState>, _admin: AdminUser, Path(id): Path<Uuid>) -> Result<StatusCode, AppError> {
    let result=sqlx::query("UPDATE equipments SET is_active=false,updated_at=now() WHERE id=$1").bind(id).execute(&state.pool).await.map_err(map_database_error)?;
    if result.rows_affected()==0 { return Err(AppError::NotFound); }
    Ok(StatusCode::NO_CONTENT)
}

pub(crate) async fn load_equipment(state:&AppState,id:Uuid)->Result<EquipmentRow,AppError>{
    sqlx::query_as::<_,EquipmentRow>("SELECT e.id,e.name,e.slug,e.description,e.category_id,c.name AS category,e.image_url,e.is_active,COUNT(DISTINCT u.id)::bigint AS quantity,COUNT(DISTINCT u.id) FILTER (WHERE u.is_active AND u.condition NOT IN('RETIRED','DAMAGED','NEEDS_REPAIR') AND NOT EXISTS(SELECT 1 FROM unit_reservations r JOIN rental_items ri ON ri.id=r.rental_item_id JOIN rentals rr ON rr.id=ri.rental_id WHERE r.equipment_unit_id=u.id AND r.is_active AND rr.status NOT IN('CANCELLED','RETURNED')))::bigint AS available,COALESCE(p.daily,0)::bigint AS daily,COALESCE(p.weekly,0)::bigint AS weekly,COALESCE(p.monthly,0)::bigint AS monthly,e.created_at FROM equipments e JOIN categories c ON c.id=e.category_id LEFT JOIN equipment_units u ON u.equipment_id=e.id LEFT JOIN equipment_prices p ON p.equipment_id=e.id WHERE e.id=$1 GROUP BY e.id,c.name,p.daily,p.weekly,p.monthly")
        .bind(id).fetch_optional(&state.pool).await.map_err(map_database_error)?.ok_or(AppError::NotFound)
}

pub(crate) fn equipment_json(row:EquipmentRow, compatibility:bool)->Value{
    if compatibility { json!({"id":row.id,"name":row.name,"slug":row.slug,"description":row.description,"category":row.category,"imageUrl":row.image_url,"isActive":row.is_active,"stock":{"quantity":row.quantity,"available":row.available},"price":{"daily":row.daily,"weekly":row.weekly,"monthly":row.monthly},"createdAt":row.created_at}) }
    else { json!({"id":row.id,"name":row.name,"slug":row.slug,"description":row.description,"categoryId":row.category_id,"category":row.category,"imageUrl":row.image_url,"isActive":row.is_active,"quantity":row.quantity,"available":row.available,"price":{"daily":row.daily,"weekly":row.weekly,"monthly":row.monthly},"createdAt":row.created_at}) }
}

async fn resolve_category(tx:&mut sqlx::Transaction<'_,sqlx::Postgres>,category:Option<Uuid>,fallback:&str)->Result<Uuid,AppError>{
    if let Some(category)=category { return sqlx::query_scalar("SELECT id FROM categories WHERE id=$1 AND is_active=true").bind(category).fetch_optional(&mut **tx).await.map_err(map_database_error)?.ok_or(AppError::validation("Kategori tidak ditemukan")); }
    sqlx::query_scalar("SELECT id FROM categories WHERE (slug=$1 OR name=$2) AND is_active=true").bind(kulmitala_common::utils::slugify(fallback)).bind(fallback.trim()).fetch_optional(&mut **tx).await.map_err(map_database_error)?.ok_or_else(||AppError::validation("Kategori tidak ditemukan"))
}
fn clean_text(value:&str,label:&str,min:usize,max:usize)->Result<String,AppError>{ kulmitala_common::validation::required_text(value,label,min,max) }
fn validate_prices(daily:i64,weekly:i64,monthly:i64)->Result<(),AppError>{if [daily,weekly,monthly].iter().any(|value| *value<0 || *value>1_000_000_000){return Err(AppError::validation("Harga harus berada antara 0 dan 1.000.000.000"));}Ok(())}
fn slugify_short(value:&str)->String{kulmitala_common::utils::slugify(value).chars().take(20).collect()}
