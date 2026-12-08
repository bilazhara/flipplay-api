<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use PHPOpenSourceSaver\JWTAuth\Contracts\JWTSubject;

class User extends Authenticatable implements JWTSubject
{
    use HasFactory, Notifiable;

    protected $fillable = ['name', 'email', 'password'];

    protected $hidden = ['password', 'remember_token'];

    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password'          => 'hashed',
        ];
    }

    // Satu User bisa mengoleksi banyak Media
    public function media(): BelongsToMany
    {
        return $this->belongsToMany(Media::class);
    }

    // Identitas yang disimpan di dalam token (claim "sub")
    public function getJWTIdentifier()
    {
        return $this->getKey();
    }

    // Data tambahan di payload token (dikosongkan)
    public function getJWTCustomClaims(): array
    {
        return [];
    }
}