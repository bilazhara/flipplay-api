<?php

namespace App\Http\Controllers;

use App\Http\Requests\LoginRequest;
use App\Http\Requests\RegisterRequest;
use App\Http\Resources\UserResource;
use App\Models\User;

class AuthController extends Controller
{
    public function register(RegisterRequest $request)
    {
        // role tidak dibaca dari request -> otomatis 'user' (default kolom)
        // refresh() memuat ulang dari database supaya nilai default role ikut terbaca
        $user = User::create($request->only('name', 'email', 'password'))->refresh();

        return response()->json([
            'message' => 'User registered successfully',
            'user'    => new UserResource($user),
        ], 201);
    }

    public function login(LoginRequest $request)
    {
        $token = auth('api')->attempt($request->only('email', 'password'));

        if (! $token) {
            return response()->json(['message' => 'Invalid email or password'], 401);
        }

        return response()->json([
            'message'    => 'Login successfully',
            'user'       => new UserResource(auth('api')->user()),
            'token'      => $token,
            'token_type' => 'bearer',
            'expires_in' => auth('api')->factory()->getTTL() * 60,
        ]);
    }

    public function me()
    {
        return response()->json(['user' => new UserResource(auth('api')->user())], 200);
    }

    public function logout()
    {
        auth('api')->logout(); // token masuk blacklist

        return response()->json(['message' => 'Successfully logged out']);
    }
}