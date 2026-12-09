<?php

namespace App\Events;

use Illuminate\Broadcasting\PrivateChannel;
use Illuminate\Contracts\Broadcasting\ShouldBroadcastNow;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class BookChanged implements ShouldBroadcastNow
{
    use Dispatchable, SerializesModels;

    public function __construct(
        public int $bookId,
        public int $userId,
        public string $action
    ) {}

    public function broadcastOn(): array
    {
        return [
            new PrivateChannel('books.' . $this->userId),
        ];
    }

    public function broadcastAs(): string
    {
        return 'book.changed';
    }

    public function broadcastWith(): array
    {
        return [
            'book_id' => $this->bookId,
            'user_id' => $this->userId,
            'action' => $this->action,
        ];
    }
}
