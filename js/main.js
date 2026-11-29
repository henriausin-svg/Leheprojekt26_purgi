// kohad lehe otsingukasti js, autor: Henri
// koostamiseks on peamiselt kasutatud mdn dokumentatsiooni
// https://developer.mozilla.org/en-US/docs/Web/API/Element/input_event
// https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelectorAll

// leiab otsingukasti, loetelu kohad
const otsingukast = document.getElementById("koha-otsing");
const kohad = document.querySelectorAll(".tulp li");

// kontrollib html elemente
// kui otsingukasti või kohti pole, lõpetab töö
if (!otsingukast || kohad.length === 0) {
} else {

    // reageerib sisestusele
    otsingukast.addEventListener("input", function () {

        // otsingusõna väiketähtedeks
        const otsisona = otsingukast.value
            .trim()
            .toLocaleLowerCase("et");

        // kontrollib ükshaaval loetelu kohti
        kohad.forEach(function (koht) {

            // leiab koha nime sisaldava lingi
            const kohaLink = koht.querySelector(".koha-link");

            // jätab koha vahele, kui puudub nime link
            if (!kohaLink) {
                return;
            }

            // koha nimi väiketähtedeks
            const kohanimi = kohaLink.textContent
                .trim()
                .toLocaleLowerCase("et");

            // kontrollib kas koha nimi sisaldab otsingusõna
            const sobib = kohanimi.includes(otsisona);

            //peidab mitte sobivad kohad
            koht.hidden = !sobib;
        });
    });
}
