<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Facades\Storage; // BARU

class MediaResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id'       => $this->id,
            'title'    => $this->title,
            'type'     => $this->type,
            'year'     => $this->year,
            'score'    => $this->score,
            'genres'   => $this->genres,
            'episodes' => $this->when($this->type === 'anime', $this->episodes),
            'chapters' => $this->when($this->type === 'manga', $this->chapters),
            // BARU: path di storage dan URL publik yang bisa dibuka di browser
            'thumbnail'     => $this->thumbnail,
            'thumbnail_url' => $this->thumbnail ? Storage::disk('public')->url($this->thumbnail) : null,
            // hanya muncul kalau relasi users sudah di-load
            'users'    => UserResource::collection($this->whenLoaded('users')),
        ];
    }
}