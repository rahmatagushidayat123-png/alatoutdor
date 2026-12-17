use sqlx::PgPool;
#[derive(Clone)]pub struct RentalRepository{pub pool:PgPool}
impl RentalRepository{pub fn new(pool:PgPool)->Self{Self{pool}}}
