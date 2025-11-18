import { useEffect, useState } from "react";
import axios from "axios";

type Pegawai = {
  id: number;
  nama: string;
  jabatan: string;
  gaji: number;
};

export default function App() {
  const [pegawai, setPegawai] = useState<Pegawai[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [showForm, setShowForm] = useState<boolean>(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  const [nama, setNama] = useState<string>("");
  const [jabatan, setJabatan] = useState<string>("");
  const [gaji, setGaji] = useState<number>(0);

  const resetForm = () => {
    setNama("");
    setJabatan("");
    setGaji(0);
    setEditingId(null);
  };

  const createPegawai = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setIsLoading(true);
      if (editingId) {
        await axios.put(`http://127.0.0.1:8000/api/pegawai/${editingId}`, {
          nama,
          jabatan,
          gaji,
        });
      } else {
        await axios.post("http://127.0.0.1:8000/api/pegawai", {
          nama,
          jabatan,
          gaji,
        });
      }
      getPegawai();
      resetForm();
      setShowForm(false);
    } catch (error) {
      alert(`Gagal ${editingId ? "mengubah" : "menambahkan"} pegawai.`);
    } finally {
      setIsLoading(false);
    }
  };

  const getPegawai = async () => {
    try {
      setIsLoading(true);
      const response = (await axios.get("http://127.0.0.1:8000/api/pegawai"))
        .data.data;
      setPegawai(response);
    } catch (error) {
      alert("Gagal mengambil data pegawai.");
    } finally {
      setIsLoading(false);
    }
  };

  const deletePegawai = async (id: number) => {
    if (window.confirm("Apakah Anda yakin ingin menghapus data ini?")) {
      try {
        setIsLoading(true);
        await axios.delete(`http://127.0.0.1:8000/api/pegawai/${id}`);
        getPegawai();
      } catch (error) {
        alert("Gagal menghapus data pegawai.");
      } finally {
        setIsLoading(false);
      }
    }
  };

  const editPegawai = (p: Pegawai) => {
    setNama(p.nama);
    setJabatan(p.jabatan);
    setGaji(p.gaji);
    setEditingId(p.id);
    setShowForm(true);
  };

  useEffect(() => {
    getPegawai();
  }, []);

  return (
    <div className="container py-4">
      <div className="row justify-content-center">
        <div className="col-lg-10">
          <div className="card shadow-sm mb-4">
            <div className="card-header bg-primary text-white d-flex justify-content-between align-items-center">
              <h4 className="mb-0">Data Pegawai</h4>
              <button
                className="btn btn-light"
                onClick={() => {
                  resetForm();
                  setShowForm(!showForm);
                }}
              >
                {showForm ? "Tutup Form" : "Tambah Data"}
              </button>
            </div>
            <div className="card-body">
              {showForm && (
                <form onSubmit={createPegawai} className="mb-4">
                  <h5 className="mb-3">
                    {editingId ? "Edit Pegawai" : "Tambah Pegawai"}
                  </h5>
                  <div className="row">
                    <div className="col-md-4 mb-3">
                      <label htmlFor="nama" className="form-label">
                        Nama
                      </label>
                      <input
                        id="nama"
                        className="form-control"
                        type="text"
                        placeholder="Nama"
                        value={nama}
                        onChange={(e) => setNama(e.target.value)}
                        required
                      />
                    </div>
                    <div className="col-md-4 mb-3">
                      <label htmlFor="jabatan" className="form-label">
                        Jabatan
                      </label>
                      <input
                        id="jabatan"
                        className="form-control"
                        type="text"
                        placeholder="Jabatan"
                        value={jabatan}
                        onChange={(e) => setJabatan(e.target.value)}
                        required
                      />
                    </div>
                    <div className="col-md-4 mb-3">
                      <label htmlFor="gaji" className="form-label">
                        Gaji
                      </label>
                      <input
                        id="gaji"
                        className="form-control"
                        type="number"
                        placeholder="Gaji"
                        value={gaji || ""}
                        onChange={(e) => setGaji(Number(e.target.value))}
                        required
                      />
                    </div>
                  </div>
                  <div className="d-flex gap-2">
                    <button type="submit" className="btn btn-primary">
                      {editingId ? "Update" : "Simpan"}
                    </button>
                    <button
                      type="button"
                      className="btn btn-danger"
                      onClick={() => {
                        resetForm();
                        setShowForm(false);
                      }}
                    >
                      Batal
                    </button>
                  </div>
                </form>
              )}

              {isLoading ? (
                <div className="text-center py-4">
                  <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                </div>
              ) : (
                <div className="table-responsive">
                  <table className="table table-striped table-hover">
                    <thead className="table-dark">
                      <tr>
                        <th scope="col">Id</th>
                        <th scope="col">Nama</th>
                        <th scope="col">Jabatan</th>
                        <th scope="col">Gaji</th>
                        <th scope="col" className="text-center">
                          Aksi
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {pegawai.length > 0 ? (
                        pegawai.map((p) => (
                          <tr key={p.id}>
                            <td>{p.id}</td>
                            <td>{p.nama}</td>
                            <td>{p.jabatan}</td>
                            <td>
                              {p.gaji}
                            </td>
                            <td className="text-center">
                              <button
                                className="btn btn-sm btn-warning me-1"
                                onClick={() => editPegawai(p)}
                              >
                                Edit
                              </button>
                              <button
                                className="btn btn-sm btn-danger"
                                onClick={() => deletePegawai(p.id)}
                              >
                                Hapus
                              </button>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={5} className="text-center py-3">
                            Tidak ada data pegawai
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}