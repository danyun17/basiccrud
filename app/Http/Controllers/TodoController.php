<?php

namespace App\Http\Controllers;
use App\Models\Todo;
use Illuminate\Http\Request;
use Inertia\Inertia;

class TodoController extends Controller
{  
    public function destroy(Todo $todo){
        $todo->delete();
        return back()->with('message','Data berhasil dihapus');
    }
    
    
    public function edit(Todo $todo){
    return Inertia::render('Edit', ['todo' => $todo]);
}

public function update(Todo $todo, Request $request){
    $data = $request->validate([
        'name'=> 'required|min:3',
        'is_complete'=> 'boolean'
    ]);
    $todo->update($data);
    return redirect()->route("todo")->with('message','Todo sukses diubah');
}

public function updateComplete(Todo $todo, Request $request){
    $data = $request->validate([
        'is_complete'=> 'boolean'
    ]);
  $todo->update($data);
  return back()->with('message','Todo sukses diubah');
}

public function index() {
    return Inertia::render('Todo', ['todos' => Todo::latest()->paginate(2)]);
}


public function store(Request $request){
    $data = $request->validate([
        'name'=> 'required|min:3',
        'is_complete'=> 'boolean'
    ],
    [
        'name.required' => "nama todo harus diisi",
        'name.min' => "minimal 3 huruf"
    ]


);
    Todo::create($data);

    return back()->with('message','Todo sukses disimpan');
}
}