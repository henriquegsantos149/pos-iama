export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method Not Allowed' });
  }

  const apiKey = process.env.ACTIVE_API_KEY;

  if (!apiKey) {
    return res.status(500).json({ message: 'API key is missing' });
  }

  const {
    nome,
    email,
    telefone,
    formacao,
    area,
    utm_source,
    utm_medium,
    utm_campaign,
    utm_content,
    utm_term
  } = req.body;

  try {
    // Format Date: DD/MM/YYYY or just current local date string (depending on what AC expects for Date fields)
    // ActiveCampaign date fields usually expect YYYY-MM-DD
    const currentDate = new Date().toISOString().split('T')[0];

    // 1. Sync Contact
    const [syncResponse] = await Promise.all([
      fetch('https://ambientalpro.api-us1.com/api/3/contact/sync', {
        method: 'POST',
        headers: {
          'Api-Token': apiKey,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          contact: {
            email,
            firstName: nome,
            phone: telefone,
            fieldValues: [
              { field: '831', value: utm_campaign || '' },
              { field: '832', value: utm_source || '' },
              { field: '833', value: utm_medium || '' },
              { field: '834', value: utm_content || '' },
              { field: '835', value: utm_term || '' },
              { field: '836', value: formacao || '' },
              { field: '837', value: area || '' },
              { field: '838', value: currentDate }
            ]
          }
        })
      }),
      sendMake(req.body)
    ]);

    if (!syncResponse.ok) {
      const errorText = await syncResponse.text();
      console.error('Error syncing contact:', errorText);
      return res.status(500).json({ message: 'Failed to sync contact with ActiveCampaign' });
    }

    const syncData = await syncResponse.json();
    const contactId = syncData.contact.id;

    // 2. Add Tag (466: [LISTA DE ESPERA] [POS IA.MA] Lead)
    const tagResponse = await fetch('https://ambientalpro.api-us1.com/api/3/contactTags', {
      method: 'POST',
      headers: {
        'Api-Token': apiKey,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        contactTag: {
          contact: contactId,
          tag: '466'
        }
      })
    });

    if (!tagResponse.ok) {
      const errorText = await tagResponse.text();
      console.error('Error adding tag:', errorText);
      return res.status(500).json({ message: 'Failed to add tag to contact in ActiveCampaign' });
    }

    return res.status(200).json({ success: true });

  } catch (error) {
    console.error('Serverless function error:', error);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
}

async function sendMake(data) {
  const destination = '9n5ybq4wdtw5j7mc5bli1yba9fephvdd';
  if (!/^\S+@[^\s@]+\.\S+$/.test(data.email || '')) return false;
  const fields = ['nome', 'name', 'email', 'telefone', 'phone', 'whatsapp', 'formacao',
    'graduacao', 'education', 'area', 'education_area', 'utm_source', 'utm_medium',
    'utm_campaign', 'utm_content', 'utm_term'];
  const payload = Object.fromEntries(fields.map(field => [field, data[field] ?? '']));
  if (Object.values(payload).some(value =>
    !['string', 'number'].includes(typeof value) || String(value).length > 500)) return false;
  try {
    const response = await fetch('https://hook.us1.make.com/' + destination, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...payload,
        nome: payload.nome || payload.name,
        telefone: payload.telefone || payload.phone || payload.whatsapp,
        formacao: payload.formacao || payload.graduacao || payload.education,
        area: payload.area || payload.education_area,
        data_inscricao: new Date().toISOString()
      }),
      signal: AbortSignal.timeout(2500)
    });
    if (!response.ok) console.error('Make rejeitou o envio', response.status);
    return response.ok;
  } catch {
    console.error('Falha de comunicação com Make');
    return false;
  }
}
