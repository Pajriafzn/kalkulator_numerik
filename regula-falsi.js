function calculateRegulaFalsi() {
    const fStr = document.getElementById('functionInput').value;
    let a = parseFloat(document.getElementById('lowerBound').value);
    let b = parseFloat(document.getElementById('upperBound').value);
    const eps = parseFloat(document.getElementById('tolerance').value);
    const maxIter = 100; // N (Iterasi Maksimal)

    const tableBody = document.querySelector('#iterationTable tbody');
    const resultSection = document.getElementById('resultSection');
    const statusMessage = document.getElementById('statusMessage');
    const finalResult = document.getElementById('finalResult');

    tableBody.innerHTML = "";
    statusMessage.innerHTML = "";
    resultSection.classList.remove('hidden');

    try {
        const f = (x) => math.evaluate(fStr, { x: x });

        let fa = f(a);
        let fb = f(b);

        // PERIKSA: f(a) * f(b) < 0?
        if (fa * fb >= 0) {
            statusMessage.innerHTML = `<div class="error-box">f(a)*f(b) >= 0. Pilih interval [a, b] baru sesuai flowchart!</div>`;
            return;
        }

        let i = 1;
        let c, fc;

        while (i <= maxIter) {
            // Rumus Titik Palsu: c = (a*f(b) - b*f(a)) / (f(b) - f(a))
            c = (a * fb - b * fa) / (fb - fa);
            fc = f(c);

            // Tambahkan ke tabel
            const row = `<tr>
                <td>${i}</td>
                <td>${a.toFixed(6)}</td>
                <td>${b.toFixed(6)}</td>
                <td><strong>${c.toFixed(6)}</strong></td>
                <td>${fc.toFixed(6)}</td>
            </tr>`;
            tableBody.innerHTML += row;

            // CEK: |f(c)| < eps atau i > N?
            if (Math.abs(fc) < eps) {
                break;
            }

            // CEK TANDA: f(a) * f(c) < 0?
            if (fa * fc < 0) {
                // Ya: Perbarui batas atas
                b = c;
                fb = fc;
            } else {
                // Tidak: Perbarui batas bawah
                a = c;
                fa = fc;
            }

            i++;
        }

        finalResult.innerHTML = `Akar ditemukan pada x ≈ ${c.toFixed(6)} <br> 
        <span style="font-weight:400; font-size:0.8rem text-color:#64748b">Selesai pada iterasi ke-${i}</span>`;

    } catch (error) {
        statusMessage.innerHTML = `<div class="error-box">Kesalahan: ${error.message}</div>`;
    }
}