import { useState } from "react";

export default function StatEduApp() {
  const [tab, setTab] = useState("beranda");
  const [rows, setRows] = useState([
    { kelas: "10-19", f: 5 },
    { kelas: "20-29", f: 8 },
    { kelas: "30-39", f: 12 },
  ]);
  const [hasil, setHasil] = useState("");

  const tambahBaris = () => {
    setRows([...rows, { kelas: "", f: "" }]);
  };

  const updateRow = (i, key, val) => {
    const copy = [...rows];
    copy[i][key] = val;
    setRows(copy);
  };

  const hitungMean = () => {
    let totalFx = 0;
    let totalF = 0;

    rows.forEach((r) => {
      if (!r.kelas || !r.kelas.includes("-")) return;
      const sp = r.kelas.split("-");
      const a = parseFloat(sp[0]);
      const b = parseFloat(sp[1]);
      const f = parseFloat(r.f);
      if (!isNaN(a) && !isNaN(b) && !isNaN(f)) {
        const xi = (a + b) / 2;
        totalFx += xi * f;
        totalF += f;
      }
    });

    if (totalF === 0) setHasil("-");
    else setHasil((totalFx / totalF).toFixed(2));
  };

  const TabBtn = ({ id, label }) => (
    <button
      onClick={() => setTab(id)}
      className={`px-4 py-2 rounded-lg font-semibold transition shadow ${
        tab === id
          ? "bg-orange-500 text-white scale-105"
          : "bg-blue-600 text-white hover:brightness-110"
      }`}
    >
      {label}
    </button>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-cyan-500 to-teal-500">
      {/* HEADER */}
      <div className="fixed top-0 left-0 right-0 bg-white shadow z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 text-white flex items-center justify-center font-bold">
              Σ
            </div>
            <div>
              <div className="font-bold text-lg text-gray-800">
                StatEdu Interaktif
              </div>
              <div className="text-sm text-gray-500">
                Pemusatan Data Kelompok
              </div>
            </div>
          </div>

          <div className="flex gap-2 flex-wrap">
            <TabBtn id="beranda" label="Beranda" />
            <TabBtn id="materi" label="Materi" />
            <TabBtn id="tutor" label="Tutor" />
            <TabBtn id="evaluasi" label="Evaluasi" />
          </div>
        </div>
      </div>

      {/* CONTENT */}
      <div className="max-w-4xl mx-auto pt-32 pb-16 px-4">
        {tab === "beranda" && (
          <Card title="Beranda">
            Website edukasi interaktif untuk mempelajari pemusatan data
            berkelompok: mean, median, dan modus. Tersedia materi, tutor, dan
            evaluasi online.
          </Card>
        )}

        {tab === "materi" && (
          <Card title="Materi">
            <ul className="list-disc ml-6 space-y-2">
              <li>Mean data berkelompok</li>
              <li>Median data berkelompok</li>
              <li>Modus data berkelompok</li>
            </ul>
          </Card>
        )}

        {tab === "tutor" && (
          <Card title="Tutor">
            <div className="flex gap-2 mb-3 flex-wrap">
              <button className="px-3 py-1 rounded bg-black text-white">
                Mean
              </button>
              <button className="px-3 py-1 rounded bg-black text-white">
                Median
              </button>
              <button className="px-3 py-1 rounded bg-black text-white">
                Modus
              </button>
            </div>
            Pilih sub tutor untuk melihat langkah penyelesaian.
          </Card>
        )}

        {tab === "evaluasi" && (
          <Card title="Evaluasi — Hitung Mean">
            <div className="space-y-2">
              {rows.map((r, i) => (
                <div key={i} className="grid grid-cols-2 gap-2">
                  <input
                    className="border rounded px-2 py-1"
                    placeholder="Kelas (10-19)"
                    value={r.kelas}
                    onChange={(e) =>
                      updateRow(i, "kelas", e.target.value)
                    }
                  />
                  <input
                    className="border rounded px-2 py-1"
                    type="number"
                    placeholder="Frekuensi"
                    value={r.f}
                    onChange={(e) => updateRow(i, "f", e.target.value)}
                  />
                </div>
              ))}
            </div>

            <div className="mt-4 flex gap-2 flex-wrap">
              <button
                onClick={tambahBaris}
                className="px-4 py-2 rounded bg-purple-600 text-white"
              >
                Tambah Baris
              </button>
              <button
                onClick={hitungMean}
                className="px-4 py-2 rounded bg-pink-600 text-white"
              >
                Hitung Mean
              </button>
            </div>

            <div className="mt-4 font-bold text-lg">Mean ≈ {hasil}</div>
          </Card>
        )}
      </div>
    </div>
  );
}

function Card({ title, children }) {
  return (
    <div className="bg-white/95 rounded-2xl shadow-xl p-6">
      <h2 className="text-xl font-bold mb-3">{title}</h2>
      <div className="text-gray-700 leading-relaxed">{children}</div>
    </div>
  );
}
