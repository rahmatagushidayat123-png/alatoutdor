use sqlx::PgPool;
#[derive(Clone)]pub struct EquipmentRepository{pub pool:PgPool}
impl EquipmentRepository{pub fn new(pool:PgPool)->Self{Self{pool}}}
