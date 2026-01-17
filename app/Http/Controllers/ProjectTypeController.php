<?php

namespace App\Http\Controllers;

use App\Models\ProjectType;
use Illuminate\Http\Request;

class ProjectTypeController extends Controller
{
    public function index()
    {
        return ProjectType::all();
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255|unique:project_types,name',
        ]);

        $projectType = ProjectType::create([
            'name' => $request->name,
        ]);

        return response()->json($projectType, 201);
    }

    public function destroy($id)
    {
        $projectType = ProjectType::findOrFail($id);
        $projectType->delete();

        return response()->json(['message' => 'Project Type deleted successfully'], 200);
    }
}
