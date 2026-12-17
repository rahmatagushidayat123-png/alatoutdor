use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Copy, Deserialize)]
pub struct PaginationQuery {
    #[serde(default = "default_page")]
    pub page: u32,
    #[serde(default = "default_limit")]
    pub limit: u32,
}

fn default_page() -> u32 {
    1
}
fn default_limit() -> u32 {
    20
}

impl Default for PaginationQuery {
    fn default() -> Self {
        Self { page: 1, limit: 20 }
    }
}

impl PaginationQuery {
    pub fn normalized(self) -> Self {
        Self {
            page: self.page.max(1),
            limit: self.limit.clamp(1, 100),
        }
    }
    pub fn offset(self) -> i64 {
        let value = self.normalized();
        i64::from((value.page - 1) * value.limit)
    }
    pub fn limit_i64(self) -> i64 {
        i64::from(self.normalized().limit)
    }
}

#[derive(Debug, Serialize)]
pub struct Paginated<T> {
    pub items: Vec<T>,
    pub page: u32,
    pub limit: u32,
    pub total: i64,
    pub total_pages: u32,
}

impl<T> Paginated<T> {
    pub fn new(items: Vec<T>, query: PaginationQuery, total: i64) -> Self {
        let query = query.normalized();
        let total_pages = (total.max(0) as u32).div_ceil(query.limit);
        Self {
            items,
            page: query.page,
            limit: query.limit,
            total,
            total_pages,
        }
    }
}
