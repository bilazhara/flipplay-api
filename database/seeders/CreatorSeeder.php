<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

class CreatorSeeder extends Seeder
{
    public function run(): void
    {
        $user = User::firstOrNew(['email' => 'creator@flipplay.test']);

        // forceFill dipakai karena role sengaja tidak ada di $fillable
        $user->forceFill([
            'name'     => 'Creator FlipPlay',
            'password' => 'password123', // otomatis di-hash oleh cast
            'role'     => 'creator',
        ])->save();
    }
}