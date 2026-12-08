<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\MediaController;
use App\Http\Controllers\UserController;
use Illuminate\Support\Facades\Route;

/* ---------- PUBLIC ---------- */
Route::prefix('auth')->group(function () {
    Route::post('register', [AuthController::class, 'register']);
    Route::post('login', [AuthController::class, 'login']);
});

// Browsing media boleh tanpa login (hanya baca)
Route::apiResource('media', MediaController::class)
    ->only(['index', 'show'])
    ->parameters(['media' => 'media']);

/* ---------- PROTECTED (harus login) ---------- */
Route::middleware('auth:api')->group(function () {

    Route::prefix('auth')->group(function () {
        Route::get('me', [AuthController::class, 'me']);
        Route::post('logout', [AuthController::class, 'logout']);
    });

    // Koleksi pribadi (user & creator)
    Route::get('/users/{user}/collection', [UserController::class, 'collection']);
    Route::post('/users/{user}/collection', [UserController::class, 'addToCollection']);
    Route::delete('/users/{user}/collection/{media}', [UserController::class, 'removeFromCollection']);

    /* ---------- CREATOR STUDIO (login + role creator) ---------- */
    // Urutan wajib: auth:api dulu (di group luar), baru role
    Route::middleware('role:creator')->prefix('creator')->group(function () {
        Route::apiResource('media', MediaController::class)
            ->parameters(['media' => 'media'])
            ->names('creator.media');

        Route::get('/users', [UserController::class, 'index']);
        Route::post('/users', [UserController::class, 'store']);
        Route::patch('/users/{user}', [UserController::class, 'update']);
    });
});