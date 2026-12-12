<?php

use Illuminate\Support\Facades\Broadcast;
use App\Models\User;

Broadcast::channel('books.{userId}', function (User $user, int $userId) {
    return $user->id === $userId;
});

Broadcast::channel('categories', function (User $user) {
    return $user !== null;
});

Broadcast::channel('announcements', function (User $user) {
    return $user !== null;
});
