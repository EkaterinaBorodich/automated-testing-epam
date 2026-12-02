const DashboardPage = require('./dashboard.page');
const DoctorsPage = require('./doctors.page');
const PatientsPage = require('./patients.page');
const SchedulePage = require('./schedule.page');

const dashboardPage = new DashboardPage();
const doctorsPage = new DoctorsPage();
const patientsPage = new PatientsPage();
const schedulePage = new SchedulePage();

function pages(name) {
  const items = {
    dashboard: dashboardPage,
    doctors: doctorsPage,
    patients: patientsPage,
    calendar: schedulePage,
  };
  return items[name.toLowerCase()];
}

module.exports = {
  dashboardPage,
  doctorsPage,
  patientsPage,
  schedulePage,
  pages,
};