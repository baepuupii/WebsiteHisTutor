let chartInstance = null;

function addRow() {
  const table = document.getElementById("inputTable");
  const row = table.insertRow(-1);

  const cell1 = row.insertCell(0);
  cell1.innerHTML = `
    <input type="number" class="batasInput bawah"> - 
    <input type="number" class="batasInput atas">
  `;

  const cell2 = row.insertCell(1);
  cell2.innerHTML = `<input type="number" class="freqInput">`;
}

function generateTable() {
  const batasBawahInputs = document.querySelectorAll(".batasInput.bawah");
  const batasAtasInputs = document.querySelectorAll(".batasInput.atas");
  const freqInputs = document.querySelectorAll(".freqInput");

  let data = [];

  for (let i = 0; i < batasBawahInputs.length; i++) {
    let bawah = parseFloat(batasBawahInputs[i].value);
    let atas = parseFloat(batasAtasInputs[i].value);
    let freq = parseInt(freqInputs[i].value);

    if (!isNaN(bawah) && !isNaN(atas) && !isNaN(freq)) {
      // hitung tepi interval
      let offset = (Number.isInteger(bawah) && Number.isInteger(atas)) ? 0.5 : 0.05;
      let tepiBawah = bawah - offset;
      let tepiAtas = atas + offset;

      data.push({
        batas: `${bawah} - ${atas}`,
        tepi: `${tepiBawah} - ${tepiAtas}`,
        freq: freq,
        tepiBawah: tepiBawah,
        tepiAtas: tepiAtas
      });
    }
  }

  // tampilkan tabel distribusi
  let html = `
    <table border="1" cellpadding="5" cellspacing="0">
      <tr>
        <th>Batas Interval</th>
        <th>Tepi Interval</th>
        <th>Frekuensi</th>
      </tr>
  `;
  data.forEach(d => {
    html += `<tr>
      <td>${d.batas}</td>
      <td>${d.tepi}</td>
      <td>${d.freq}</td>
    </tr>`;
  });
  html += `</table>`;
  document.getElementById("outputTable").innerHTML = html;

  // buat histogram
  const ctx = document.getElementById("histogramChart").getContext("2d");
  if (chartInstance) chartInstance.destroy();

  let labels = data.map(d => d.tepiBawah); // sumbu X = tepi bawah
  labels.push(data[data.length - 1].tepiAtas); // tambah tepi atas terakhir

  let freqs = data.map(d => d.freq);

  chartInstance = new Chart(ctx, {
    type: "bar",
    data: {
      labels: labels,
      datasets: [{
        label: "Frekuensi",
        data: freqs,
        backgroundColor: "rgba(255, 99, 132, 0.5)",
        borderColor: "black",
        borderWidth: 1,
        categoryPercentage: 1.0,
        barPercentage: 1.0
      }]
    },
    options: {
      scales: {
        x: {
          title: { display: true, text: "Tepi Interval" },
          offset: false
        },
        y: {
          title: { display: true, text: "Frekuensi" },
          beginAtZero: true
        }
      }
    }
  });
}
