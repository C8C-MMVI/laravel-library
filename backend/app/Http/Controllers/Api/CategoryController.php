<?php

namespace App\Http\Controllers\Api;

use App\Events\CategoryChanged;
use App\Http\Controllers\Controller;
use App\Http\Resources\CategoryResource;
use App\Models\Category;
use Illuminate\Http\Request;

class CategoryController extends Controller
{
    // Display all categories
    public function index(Request $request)
    {
        $query = Category::query()->orderBy('name');

        if ($request->user()->role === 'admin') {
            // Admins see the total number of books across all users.
            $query->withCount('books');
        } else {
            // Regular users see only their own book counts.
            $query->withCount([
                'books as books_count' => function ($books) use ($request) {
                    $books->where('user_id', $request->user()->id);
                },
            ]);
        }

        return CategoryResource::collection($query->get());
    }

    // Store a new category (admin only)
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:100|unique:categories,name',
            'description' => 'nullable|string',
        ]);

        $category = Category::create($validated);
        CategoryChanged::dispatch($category->id, 'created');
        return (new CategoryResource($category))
            ->response()
            ->setStatusCode(201);
    }

    // Display a category and the authenticated user's books
    public function show(Request $request, Category $category)
    {
        $books = $category->books()
            ->where('user_id', $request->user()->id)
            ->get();

        $category->setRelation('books', $books);

        return new CategoryResource($category);
    }

    // Admin: display unique books and ownership frequency
    public function booksInCategory(Category $category)
    {
        $groupExpression = "
            CASE
                WHEN isbn IS NOT NULL AND TRIM(isbn) <> ''
                THEN CONCAT('isbn:', TRIM(isbn))
                ELSE CONCAT(
                    'fallback:',
                    LOWER(TRIM(title)),
                    '|',
                    LOWER(TRIM(author))
                )
            END
        ";

        $books = $category->books()
            ->selectRaw("
                MIN(title) AS title,
                MIN(isbn) AS isbn,
                COUNT(DISTINCT user_id) AS frequency
            ")
            ->groupByRaw($groupExpression)
            ->orderBy('title')
            ->get();

        return response()->json([
            'data' => $books,
        ]);
    }

    // Update a category
    public function update(Request $request, Category $category)
    {
        $validated = $request->validate([
            'name' => 'sometimes|required|string|max:100|unique:categories,name,' . $category->id,
            'description' => 'nullable|string',
        ]);

        $category->update($validated);

        CategoryChanged::dispatch($category->id, 'updated');

        return new CategoryResource($category);
    }

    // Delete a category
    public function destroy(Category $category)
    {
        $categoryId = $category->id;
        
        CategoryChanged::dispatch($category->id, 'deleted');

        $category->delete();

        return response()->json([
            'message' => 'Category deleted successfully.'
        ]);
    }
}
