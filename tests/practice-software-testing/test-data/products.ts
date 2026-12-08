export const products = {
    current_page: 1,
    from: 1,
    last_page: 1,
    per_page: 2,
    to: 2,
    total: 2,
    data: [
        {
            id: "test-id-1",
            name: "Test Hammer Pro",
            description: "A custom mocked product for API testing.",
            price: 19.99,
            is_location_offer: false,
            is_rental: false,
            co2_rating: "A",
            in_stock: true,
            is_eco_friendly: true,
            product_image: {
                id: "test-image-1",
                by_name: "Test",
                by_url: "https://example.com",
                source_name: "Test",
                source_url: "https://example.com",
                file_name: "hammer.avif",
                title: "Test Hammer Pro"
            },
            category: {
                id: "test-category-1",
                name: "Hammers",
                slug: "hammers"
            },
            brand: {
                id: "test-brand-1",
                name: "MockTools"
            }
        },
        {
            id: "test-id-2",
            name: "Test Wrench Set",
            description: "A second custom mocked product for API testing.",
            price: 34.5,
            is_location_offer: false,
            is_rental: false,
            co2_rating: "B",
            in_stock: true,
            is_eco_friendly: false,
            product_image: {
                id: "test-image-2",
                by_name: "Test",
                by_url: "https://example.com",
                source_name: "Test",
                source_url: "https://example.com",
                file_name: "wrench.avif",
                title: "Test Wrench Set"
            },
            category: {
                id: "test-category-2",
                name: "Wrenches",
                slug: "wrenches"
            },
            brand: {
                id: "test-brand-2",
                name: "MockTools"
            }
        }
    ]
};
