use uuid::Uuid;

#[derive(Debug, Clone)]
pub struct RentalItemUnit {
    pub rental_item_id: Uuid,
    pub equipment_unit_id: Uuid,
}
