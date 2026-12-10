<?php

namespace App\Http\Controllers\Api;

use App\events\BookChanged;
use App\Http\Controllers\Controller;
use App\Http\Resources\BookResource;
use Illuminate\Http\Request;

class BookController extends Controller
{
    // Display only the authenticated user's books
    public function index(Request $request)
    {
        return BookResource::collection(
            $request->user()
                ->books()
                ->with('category')
                ->latest()
                ->get()
        );
    }

    // Store a book under the authenticated user
    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'author' => 'required|string|max:255',
            'book_type' => 'required|in:Fiction,Nonfiction',
            'isbn' => 'nullable|string|max:255',
            'category_id' => 'nullable|exists:categories,id',
            'publisher' => 'nullable|string|max:255',
            'publication_year' => 'nullable|integer|min:1000|max:2100',
            'description' => 'nullable|string',
            'cover_image' => 'nullable|string|max:255',
            'status' => 'required|in:Want to Read,Currently Reading,Completed,On Hold,Abandoned',
            'rating' => 'nullable|integer|min:1|max:5',
            'date_started' => 'nullable|date',
            'date_finished' => 'nullable|date|after_or_equal:date_started',
        ]);

        $book = $request->user()->books()->create($validated);

        event(new BookChanged(
            $book->id,
            $request->user()->id,
            'created'
        ));

        return (new BookResource($book->load('category')))
            ->response()
            ->setStatusCode(201);
    }

    // Display a specific book owned by the authenticated user
    public function show(Request $request, int $id)
    {
        $book = $request->user()
            ->books()
            ->with('category', 'notes')
            ->findOrFail($id);

        return new BookResource($book);
    }

    // Update only a book owned by the authenticated user
    public function update(Request $request, int $id)
    {
        $book = $request->user()
            ->books()
            ->findOrFail($id);

        $validated = $request->validate([
            'title' => 'sometimes|required|string|max:255',
            'author' => 'sometimes|required|string|max:255',
            'book_type' => 'sometimes|required|in:Fiction,Nonfiction',
            'isbn' => 'nullable|string|max:255',
            'category_id' => 'nullable|exists:categories,id',
            'publisher' => 'nullable|string|max:255',
            'publication_year' => 'nullable|integer|min:1000|max:2100',
            'description' => 'nullable|string',
            'cover_image' => 'nullable|string|max:255',
            'status' => 'sometimes|required|in:Want to Read,Currently Reading,Completed,On Hold,Abandoned',
            'rating' => 'nullable|integer|min:1|max:5',
            'date_started' => 'nullable|date',
            'date_finished' => 'nullable|date|after_or_equal:date_started',
        ]);

        $book->update($validated);

        event(new BookChanged(
            $book->id,
            $request->user()->id,
            'updated'
        ));

        return new BookResource($book->load('category'));
    }

    // Delete only a book owned by the authenticated user
    public function destroy(Request $request, int $id)
    {
        $book = $request->user()
            ->books()
            ->findOrFail($id);

        $bookId = $book->id;
        $userId = $request->user()->id;
        

        $book->delete();

        event(new BookChanged(
            $bookId,
            $userId,
            'deleted'
        ));

        return response()->json([
            'message' => 'Book deleted successfully.'
        ]);
    }
}
