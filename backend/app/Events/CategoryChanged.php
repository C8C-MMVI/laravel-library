<?php

namespace App\Events;

use Illuminate\Broadcasting\PrivateChannel;
use Illuminate\Contracts\Broadcasting\ShouldBroadcastNow;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class CategoryChanged implements ShouldBroadcastNow
{
    use Dispatchable, SerializesModels;

    public function __construct(
        public int $categoryId,
        public string $action
    ) {}

    public function broadcastOn(): array
    {
        return [
            new PrivateChannel('categories'),
        ];
    }

    public function broadcastAs(): string
    {
        return 'category.changed';
    }

    public function broadcastWith(): array
    {
        return [
            'category_id' => $this->categoryId,
            'action' => $this->action,
        ];
    }
}
