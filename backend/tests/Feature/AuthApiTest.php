<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Spatie\Permission\Models\Role;
use Tests\TestCase;

class AuthApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_user_can_register_and_receive_a_token(): void
    {
        $response = $this->postJson('/api/auth/register', [
            'name' => 'Jane Doe',
            'email' => 'jane@example.com',
            'password' => 'password123',
            'password_confirmation' => 'password123',
        ]);

        $response->assertStatus(201)
            ->assertJsonPath('user.email', 'jane@example.com');

        $this->assertDatabaseHas('users', ['email' => 'jane@example.com']);
    }

    public function test_admin_can_fetch_roles(): void
    {
        $admin = User::factory()->create();
        $admin->assignRole('admin');

        Role::create(['name' => 'admin']);

        $response = $this->actingAs($admin, 'sanctum')->getJson('/api/roles');

        $response->assertStatus(200)
            ->assertJsonStructure([
                'roles',
            ]);
    }
}
