use sqlx::PgPool;
#[derive(Clone)]pub struct AddressRepository{pub pool:PgPool}
impl AddressRepository{pub fn new(pool:PgPool)->Self{Self{pool}}}
