<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\NoteResource;
use App\Models\Note;
use Illuminate\Http\Request;

class NoteController extends Controller
{
    // Display only notes belonging to the authenticated user's books
    public function index(Request $request)
    {
        return NoteResource::collection(
            Note::whereHas('book', function ($query) use ($request) {
                $query->where('user_id', $request->user()->id);
            })
            ->with('book')
            ->latest()
            ->get()
        );
    }

    // Store a note under one of the authenticated user's books
    public function store(Request $request)
    {
        $validated = $request->validate([
            'book_id' => 'required|exists:books,id',
            'title' => 'nullable|string|max:255',
            'content' => 'required|string',
        ]);

        $book = $request->user()
            ->books()
            ->findOrFail($validated['book_id']);

        $note = $book->notes()->create([
            'title' => $validated['title'] ?? null,
            'content' => $validated['content'],
        ]);

        return (new NoteResource($note->load('book')))
            ->response()
            ->setStatusCode(201);
    }

    // Display a note owned by the authenticated user
    public function show(Request $request, int $id)
    {
        $note = Note::whereHas('book', function ($query) use ($request) {
            $query->where('user_id', $request->user()->id);
        })
        ->with('book')
        ->findOrFail($id);

        return new NoteResource($note);
    }

    // Update a note owned by the authenticated user
    public function update(Request $request, int $id)
    {
        $note = Note::whereHas('book', function ($query) use ($request) {
            $query->where('user_id', $request->user()->id);
        })
        ->findOrFail($id);

        $validated = $request->validate([
            'book_id' => 'sometimes|required|exists:books,id',
            'title' => 'nullable|string|max:255',
            'content' => 'sometimes|required|string',
        ]);

        // If changing the associated book, verify ownership first.
        if (array_key_exists('book_id', $validated)) {
            $book = $request->user()
                ->books()
                ->findOrFail($validated['book_id']);

            $note->book()->associate($book);

            unset($validated['book_id']);
        }

        $note->update($validated);

        return new NoteResource($note->load('book'));
    }

    // Delete a note owned by the authenticated user
    public function destroy(Request $request, int $id)
    {
        $note = Note::whereHas('book', function ($query) use ($request) {
            $query->where('user_id', $request->user()->id);
        })
        ->findOrFail($id);

        $note->delete();

        return response()->json([
            'message' => 'Note deleted successfully.'
        ]);
    }
}
