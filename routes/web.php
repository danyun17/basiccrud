<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\TodoController ;
Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');
});
Route::middleware('auth')->group(function (){

Route::get('/user',[UserController::class, 'index'])->name('users.index');
Route::get ('/Todo', [TodoController::class, 'Todo'])->name('contact')
;
Route::get('/todo', function () {return Inertia::render('Todo');})->middleware(['auth', 'verified'])->name('todo');
Route::post('/todo',[TodoController::class,'store'])->name('todo.store');
Route::get('/Todo/edit/{todo}',[TodoController::class,'edit'])->name('todo.edit');
Route::patch('/Todo/edit/{todo}',[TodoController::class,'update'])->name('todo.update');
Route::get('/todo', [TodoController::class, 'index'])->name('todo');
Route::patch('/Todo/edit-complete/{todo}',[TodoController::class,'updateComplete'])->name('todo.updateComplete');
Route::delete('/todo/{todo}/delete',[TodoController::class, 'destroy'])->name('todo.delete');

});
require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
