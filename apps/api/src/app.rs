use axum::{http::{header, HeaderValue, Method}, routing::get, Json, Router};
use serde_json::json;
use tower_http::cors::CorsLayer;
use crate::{handlers::health, routes, state::AppState};

pub fn router(state: AppState) -> Router {
    let api_v1 = Router::new()
        .nest("/auth", routes::auth::router())
        .nest("/users", routes::users::router())
        .nest("/addresses", routes::addresses::router())
        .nest("/categories", routes::categories::router())
        .nest("/equipments", routes::equipments::router())
        .nest("/equipment-units", routes::equipment_units::router())
        .nest("/promos", routes::promos::router())
        .nest("/rentals", routes::rentals::router())
        .nest("/inspections", routes::inspections::router())
        .nest("/penalties", routes::penalties::router())
        .nest("/reviews", routes::reviews::router())
        .nest("/payments", routes::payments::router())
        .nest("/webhooks", routes::webhooks::router())
        .nest("/refunds", routes::refunds::router());

    // Temporary aliases preserve the existing React client's /api/{products,orders,stock,prices} paths.
    let compat = Router::new()
        .nest("/auth", routes::auth::router())
        .nest("/products", routes::equipments::compat_router())
        .nest("/stock", routes::equipment_units::compat_stock_router())
        .nest("/prices", routes::equipment_units::compat_price_router())
        .nest("/orders", routes::rentals::compat_router())
        .nest("/reviews", routes::reviews::router());

    let cors = state.config.cors_origins.iter().filter_map(|origin| HeaderValue::from_str(origin).ok()).collect::<Vec<_>>();
    let cors_layer = CorsLayer::new().allow_origin(cors).allow_methods([Method::GET, Method::POST, Method::PUT, Method::PATCH, Method::DELETE, Method::OPTIONS])
        .allow_headers([header::AUTHORIZATION, header::CONTENT_TYPE]);

    Router::new()
        .route("/health", get(health::health))
        .route("/api", get(|| async { Json(json!({"service":"kulmitala-api","version":"v1"})) }))
        .nest("/api/v1", api_v1)
        .nest("/api", compat)
        .layer(cors_layer)
        .with_state(state)
}
