const { patientsPage } = require('../po/pages');

describe('Patients page', () => {
  beforeEach(async () => {
    await patientsPage.open();
  });

it('should show no patients for a name that does not exist', async () => {
  const name = `NoSuchPatient${Date.now()}`;

  await patientsPage.searchFor(name);

  await expect(patientsPage.noRecordsMessage).toExist();
  await expect(patientsPage.rows).toBeElementsArrayOfSize(0);
});
});