<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreMediaRequest;
use App\Http\Resources\MediaResource;
use App\Models\Media;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage; // BARU

class MediaController extends Controller
{
    // GET /api/media?search=judul&type=anime
    public function index(Request $request)
    {
        $media = Media::query()
            ->when($request->search, fn ($q, $s) => $q->where('title', 'like', "%{$s}%"))
            ->when($request->type, fn ($q, $t) => $q->where('type', $t))
            ->paginate(10);

        return MediaResource::collection($media);
    }

    // GET /api/media/{media}  -> detail + pengguna yang mengoleksinya
    public function show(Media $media)
    {
        return new MediaResource($media->load('users'));
    }

    // POST /api/creator/media
    public function store(StoreMediaRequest $request)
    {
        $data = $request->validated();

        // BARU: simpan file ke disk 'public' (storage/app/public/thumbnails)
        if ($request->hasFile('thumbnail')) {
            $data['thumbnail'] = $request->file('thumbnail')->store('thumbnails', 'public');
        }

        $media = Media::create($data);

        return (new MediaResource($media))->response()->setStatusCode(201);
    }

    // PATCH /api/creator/media/{media}
    // Kalau kirim file: pakai POST + field _method=PATCH (form-data)
    public function update(StoreMediaRequest $request, Media $media)
    {
        $data = $request->validated();

        // BARU: ganti file lama dengan yang baru
        if ($request->hasFile('thumbnail')) {
            if ($media->thumbnail) {
                Storage::disk('public')->delete($media->thumbnail);
            }
            $data['thumbnail'] = $request->file('thumbnail')->store('thumbnails', 'public');
        }

        $media->update($data);

        return new MediaResource($media);
    }

    // DELETE /api/creator/media/{media}
    public function destroy(Media $media)
    {
        // BARU: hapus file thumbnail ikut terhapus
        if ($media->thumbnail) {
            Storage::disk('public')->delete($media->thumbnail);
        }

        $media->delete();

        return response()->json(['message' => 'Media berhasil dihapus']);
    }
}