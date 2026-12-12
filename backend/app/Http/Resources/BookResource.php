<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class BookResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'title' => $this->title,
            'author' => $this->author,
            'book_type' => $this->book_type,
            'isbn' => $this->isbn,
            'category_id' => $this->category_id,
            'category' => $this->whenLoaded('category', function () {
                return $this->category ? [
                    'id' => $this->category->id,
                    'name' => $this->category->name,
                ] : null;
            }),
            'publisher' => $this->publisher,
            'publication_year' => $this->publication_year,
            'description' => $this->description,
            'cover_image' => $this->cover_image,
            'status' => $this->status,
            'rating' => $this->rating,
            'date_started' => $this->date_started,
            'date_finished' => $this->date_finished,
            'created_at' => $this->created_at,
        ];
    }
}
