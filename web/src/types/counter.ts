export interface Counter {
    id: string;
    name: string;
    slug: string;
    category: string;
    category_label: string | null;
    cuisine: string | null;
    description: string | null;
    rating: number | null;
    reviews: number | null;
    image: string | null;
    tag: string | null;
    accent: string | null;
    popular: boolean;
    display_order: number;
    is_active: boolean;
}