const DashboardPage = require('./dashboard.page');
const DoctorsPage = require('./doctors.page');
const PatientsPage = require('./patients.page');
const SchedulePage = require('./schedule.page');

module.exports = {
  dashboardPage: new DashboardPage(),
  doctorsPage: new DoctorsPage(),
  patientsPage: new PatientsPage(),
  schedulePage: new SchedulePage(),
};