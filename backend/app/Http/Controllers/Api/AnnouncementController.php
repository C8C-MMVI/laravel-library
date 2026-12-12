<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Announcement;
use Illuminate\Http\Request;
use App\Events\AnnouncementChanged;

class AnnouncementController extends Controller
{
    // Display all announcements, newest first
    public function index()
    {
        $announcements = Announcement::with('user:id,name')
            ->latest()
            ->get();

        return response()->json([
            'data' => $announcements,
        ]);
    }

    // Display one announcement
    public function show(Announcement $announcement)
    {
        $announcement->load('user:id,name');

        return response()->json([
            'data' => $announcement,
        ]);
    }

    // Publish an announcement (admin only)
    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'message' => 'required|string',
        ]);

        $announcement = Announcement::create([
            'user_id' => $request->user()->id,
            'title' => $validated['title'],
            'message' => $validated['message'],
        ]);

        $announcement->load('user:id,name');

        AnnouncementChanged::dispatch($announcement->id, 'created');

        return response()->json([
            'message' => 'Announcement published successfully.',
            'data' => $announcement,
        ], 201);
    }

    // Update an announcement (admin only)
    public function update(Request $request, Announcement $announcement)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'message' => 'required|string',
        ]);

        $announcement->update($validated);
        $announcement->load('user:id,name');

        AnnouncementChanged::dispatch($announcement->id, 'updated');

        return response()->json([
            'message' => 'Announcement updated successfully.',
            'data' => $announcement,
        ]);
    }

    // Delete an announcement (admin only)
    public function destroy(Announcement $announcement)
    {
        $announcementId = $announcement->id;

        $announcement->delete();

        AnnouncementChanged::dispatch($announcementId, 'deleted');

        return response()->json([
            'message' => 'Announcement deleted successfully.',
        ]);
    }
}
