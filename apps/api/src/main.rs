use kulmitala_api::{
    app,
    config::{database, AppConfig},
    state::AppState,
};
use tower_http::trace::TraceLayer;
use tracing_subscriber::EnvFilter;

#[tokio::main]
async fn main() -> Result<(), Box<dyn std::error::Error>> {
    let _ = dotenvy::dotenv();
    tracing_subscriber::fmt()
        .with_env_filter(
            EnvFilter::try_from_default_env()
                .unwrap_or_else(|_| EnvFilter::new("kulmitala_api=info,tower_http=info")),
        )
        .init();
    let config = AppConfig::from_env()?;
    let pool = database::connect(&config.database_url, 10).await?;
    database::migrate(&pool).await?;
    let address = format!("{}:{}", config.host, config.port);
    let listener = tokio::net::TcpListener::bind(&address).await?;
    tracing::info!(%address, "KULMITALA Rust API is running");
    axum::serve(
        listener,
        app::router(AppState::new(pool, config)).layer(TraceLayer::new_for_http()),
    )
    .await?;
    Ok(())
}
