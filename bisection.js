function calculateBisection() {
    const fStr = document.getElementById('functionInput').value;
    let a = parseFloat(document.getElementById('lowerBound').value);
    let b = parseFloat(document.getElementById('upperBound').value);
    const eps = parseFloat(document.getElementById('tolerance').value);
    
    const tableBody = document.querySelector('#iterationTable tbody');
    const resultSection = document.getElementById('resultSection');
    const statusMessage = document.getElementById('statusMessage');
    const finalResult = document.getElementById('finalResult');

    // Reset Tampilan
    tableBody.innerHTML = "";
    statusMessage.innerHTML = "";
    resultSection.classList.remove('hidden');

    try {
        // Fungsi pembantu untuk evaluasi f(x)
        const f = (x) => math.evaluate(fStr, { x: x });

        let fa = f(a);
        let fb = f(b);

        // PERIKSA: f(a) * f(b) >= 0? (Sesuai Flowchart)
        if (fa * fb >= 0) {
            statusMessage.innerHTML = `<div class="error-box">Metode tidak dapat digunakan. Tidak ada akar atau jumlah akar genap dalam interval [${a}, ${b}].</div>`;
            return;
        }

        let iterasi = 1;
        let c, fc;
        let diff = Math.abs(b - a);

        // LOOP: Selisih |b-a| > eps?
        while (diff > eps) {
            c = (a + b) / 2;
            fc = f(c);

            // Tambahkan baris ke tabel
            const row = `<tr>
                <td>${iterasi}</td>
                <td>${a.toFixed(6)}</td>
                <td>${b.toFixed(6)}</td>
                <td><strong>${c.toFixed(6)}</strong></td>
                <td>${fc.toFixed(6)}</td>
                <td>${diff.toFixed(6)}</td>
            </tr>`;
            tableBody.innerHTML += row;

            // CEK: f(c) tepat nol?
            if (Math.abs(fc) < 1e-12) break;

            // CEK TANDA: f(a) * f(c) < 0?
            if (fa * fc < 0) {
                // Akar di [a, c] -> Update b = c
                b = c;
                fb = fc;
            } else {
                // Akar di [c, b] -> Update a = c
                a = c;
                fa = fc;
            }

            diff = Math.abs(b - a);
            iterasi++;

            // Safety break agar tidak infinite loop jika fungsi tidak konvergen
            if (iterasi > 100) break;
        }

        finalResult.innerHTML = `Akar ditemukan pada x ≈ ${c.toFixed(6)} <br> <span style="font-weight:400; font-size:0.8rem">Iterasi selesai pada langkah ke-${iterasi-1}</span>`;

    } catch (error) {
        statusMessage.innerHTML = `<div class="error-box">Error pada penulisan fungsi: ${error.message}</div>`;
    }
}