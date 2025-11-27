const axios = require('axios');
const fs = require('fs');

const WEBHOOK = 'https://wakeUpLink!';

async function getAllCompanies() {
  let allCompanies = [];
  let start = 0;
  let fetched = 0;

  while (true) {
    try {
      const response = await axios.post(`${WEBHOOK}/crm.company.list.json`, {
        order: { ID: 'ASC' },
        filter: {},
        select: ['ID', 'TITLE', 'PHONE', 'EMAIL', 'ASSIGNED_BY_ID'],
        start: start,
      });

      const data = response.data;

      if (data.result && data.result.length > 0) {
        allCompanies = allCompanies.concat(data.result);
        fetched += data.result.length;
      }

      if (data.next) {
        start = data.next;
      } else {
        break;
      }

      if (fetched >= 15000) break;
    } catch (error) {
      console.error('Ошибка', error.response?.data || error.message);
      break;
    }
  }

  fs.writeFileSync('companies.json', JSON.stringify(allCompanies, null, 2));
}

getAllCompanies();
