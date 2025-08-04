//Must Visit this domain https://www.whois.com/whois to get the whois data
const domainList = `
save-it.us
tape-it.us
docsdot.com
docsdots.com
docdots.com
qolabb.com
liacupunctureandpt.com
safemedicalpllc.com
greencardhealth.com
aihconweb.com
medusamx.com
jerichowellnessny.com
highramp.net
akashmedicalcare.com
efficientmedicalcare.com
tnwhizsolns.com
wahidmedicalpllc.com
doc.pro
aihcon.com
loqmanmedical.com
rrmedicaloffice.com
poshoragrocery.com
livewellmedicalcare.com
healthyheartcardiac.com
jahanararezamd.com
shasthoshobar.com
shasthosobar.com
no-reply-acknowledgement.com
hasnayenmedical.com
qcmedicalcare.com
nipainclinic.com
citydocsipa.com
careonemultispecialty.co
careoneurgentcare.com
nycdocs.com
`.trim().split('\n');

const delay = (ms) => new Promise(res => setTimeout(res, ms));

const fetchWhoisData = async (domain) => {
    const url = `https://www.whois.com/whois/${domain}`;
    try {
        const res = await fetch(url);
        const html = await res.text();

        const doc = new DOMParser().parseFromString(html, 'text/html');
        const rows = [...doc.querySelectorAll('.df-row')];

        const findValue = (labelText) => {
            const row = rows.find(row =>
                row.querySelector('.df-label')?.textContent.trim().toLowerCase().includes(labelText)
            );
            return row ? row.querySelector('.df-value')?.textContent.trim() : '-';
        };

        return {
            Domain: domain,
            RegisteredOn: findValue('registered on'),
            UpdatedOn: findValue('updated on'),
            ExpiresOn: findValue('expires on')
        };

    } catch (e) {
        return {
            Domain: domain,
            RegisteredOn: 'ERROR',
            UpdatedOn: 'ERROR',
            ExpiresOn: 'ERROR'
        };
    }
};

(async () => {
    const results = [];
    for (let i = 0; i < domainList.length; i++) {
        const domain = domainList[i];
        console.log(`Fetching: ${domain}`);
        const data = await fetchWhoisData(domain);
        results.push(data);
        await delay(2000); // delay to avoid rate-limiting
    }

    // Log table in console
    console.table(results);

    // Generate CSV
    const headers = ['Domain', 'RegisteredOn', 'UpdatedOn', 'ExpiresOn'];
    const csvContent = [headers.join(','), ...results.map(row => headers.map(h => row[h]).join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });

    // Trigger download
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'domain_whois.csv';
    document.body.appendChild(a);
    a.click();
    a.remove();
})();
