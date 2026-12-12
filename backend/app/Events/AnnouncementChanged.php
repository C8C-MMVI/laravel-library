<?php

namespace App\Events;

use Illuminate\Broadcasting\PrivateChannel;
use Illuminate\Contracts\Broadcasting\ShouldBroadcastNow;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class AnnouncementChanged implements ShouldBroadcastNow
{
    use Dispatchable, SerializesModels;

    public function __construct(
        public int $announcementId,
        public string $action
    ) {}

    public function broadcastOn(): array
    {
        return [
            new PrivateChannel('announcements'),
        ];
    }

    public function broadcastAs(): string
    {
        return 'announcement.changed';
    }

    public function broadcastWith(): array
    {
        return [
            'announcement_id' => $this->announcementId,
            'action' => $this->action,
        ];
    }
}
