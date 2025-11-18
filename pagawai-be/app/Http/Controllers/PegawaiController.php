<?php

namespace App\Http\Controllers;

use App\Models\Pegawai;
use Illuminate\Http\Request;

class PegawaiController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $pegawait = Pegawai::all();
        return response()->json(["data" => $pegawait]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create(Request $request) {}

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validate = $request->validate([
            'nama' => 'required|string',
            'jabatan' => 'required|string',
            'gaji' => 'required|numeric',
        ]);
        $pegawai = Pegawai::create($validate);
        return response()->json(["message" => "Pegawai created successfully", "data" => $pegawai], 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(int $id)
    {
        $pegawai = Pegawai::findOrFail($id);
        return response()->json(["data" => $pegawai], 200);
    }
    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Pegawai $pegawai) {}

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, int $id)
    {
        $validate = $request->validate([
            'nama' => 'required|string',
            'jabatan' => 'required|string',
            'gaji' => 'required|numeric',
        ]);
        $pegawai = Pegawai::findOrFail($id);
        $pegawai->update($validate);
        return response()->json(["message" => "Pegawai updated successfully", "data" => $pegawai], 200);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(int $id)
    {
        $pegawai = Pegawai::findOrFail($id);
        $pegawai->delete();
        return response()->json(["message" => "Pegawai deleted successfully"], 200);
    }
}
