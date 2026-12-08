export interface MenuItem {
    id: string;
    counter_id: string;
    category_id: string;
    name: string;
    slug: string;
    description: string | null;
    price: number;
    image: string | null;
    type: 'veg' | 'non-veg';
    is_popular: boolean;
    is_available: boolean;
    display_order: number;

    category?: {
        id: string;
        name: string;
        image: string | null;
        display_order: number;
    };
}