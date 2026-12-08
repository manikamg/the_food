<?php

namespace App\Http\Controllers\Api\v1;

use App\Http\Controllers\Controller;
use App\Models\Counter;
use App\Services\Api\V1\CounterMenuItemService;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;


// Author: G Manikam | Software Engineer | Full Stack Developer ---------------------------
class CounterMenuItemController extends Controller
{
    public function __construct(
        private CounterMenuItemService $menuService
    ) {}

    private function validateMenuItem(
        Request $request,
        Counter $counter,
        ?string $itemId = null
    ): array {
        return $request->validate([
            'category_id' => [ 'required', 'uuid', 'exists:menu_categories,id' ],

            'name' => [ 'required', 'string', 'max:150' ],

            'slug' => [ 'required', 'string', 'max:180',
                Rule::unique('counter_menu_items', 'slug')
                    ->where(fn ($query) => $query->where( 'counter_id', $counter->id))
                    ->ignore($itemId, 'id')
            ],

            'description' => [ 'nullable', 'string' ],

            'price' => [ 'required', 'numeric', 'min:0' ],

            'image' => [ 'sometimes', 'nullable', 'image', 'mimes:jpg,jpeg,png,webp,avif', 'max:2048' ],

            'type' => [ 'required', Rule::in(['veg', 'non-veg']) ],

            'is_popular' => [ 'sometimes', 'boolean' ],

            'is_available' => [ 'sometimes', 'boolean' ],

            'display_order' => [ 'sometimes', 'integer', 'min:0' ],
        ]);
    }

    // Function to handle the index route for retrieving menu items for a specific counter
    public function index(Counter $counter)
    {
        $items = $this->menuService->index($counter);

        return response()->json([
            'success' => true,
            'error' => false,
            'message' => 'Menu items retrieved successfully.',
            'data' => $items,
        ]);
    }
   
    // Function to handle the store route for creating a new menu item for a specific counter
    public function store(Request $request, Counter $counter)
    {
        $data = $this->validateMenuItem($request, $counter);

        $item = $this->menuService->store($counter, $data);

        return response()->json([
            'success' => true,
            'error' => false,
            'message' => 'Menu item created successfully.',
            'data' => $item,
        ], 201);
    }

    // Function to handle the show route for retrieving a specific menu item for a specific counter
    public function show(Counter $counter, string $item)
    {
        $menuItem = $this->menuService->show($counter, $item);

        return response()->json([
            'success' => true,
            'error' => false,
            'message' => 'Menu item retrieved successfully.',
            'data' => $menuItem,
        ]);
    }
    
}
