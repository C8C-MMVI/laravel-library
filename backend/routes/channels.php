<?php

use Illuminate\Support\Facades\Broadcast;
use App\Models\User;

Broadcast::channel('books.{userId}', function (User $user, int $userId) {
    return $user->id === $userId;
});