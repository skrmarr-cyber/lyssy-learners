/* Official learner-hour targets for Australian states and territories.
   Update this file when a government page changes.
   lastChecked is shown on the My Hours screen. */
window.LYSSY_HOURS_DATA = {
  lastChecked: "30 December 2026",
  unofficialNote:
    "Lyssy Learners is not an official government app. Always check the official page for your state or territory.",
  nightNote: "Night driving usually means between sunset and sunrise.",
  states: {
    QLD: {
      name: "Queensland",
      required: true,
      totalHours: 100,
      nightHours: 10,
      summary: "Under 25: 100 hours, including 10 at night.",
      note: "If you are under 25, Queensland asks for at least 100 hours of supervised driving, including 10 hours at night. If you are 25 or over, you do not have to complete a logbook, but practice still helps.",
      source: "https://www.qld.gov.au/transport/licensing/getting/learner-logbook",
    },
    NSW: {
      name: "New South Wales",
      required: true,
      totalHours: 120,
      nightHours: 20,
      summary: "Under 25: 120 hours, including 20 at night.",
      note: "If you are under 25, NSW asks for at least 120 hours of supervised driving, including 20 hours at night. If you are 25 or over, you do not have to log hours. Some courses and instructor lessons can add bonus hours on the official logbook.",
      source: "https://www.nsw.gov.au/driving-boating-and-transport/driver-and-rider-licences/driver/learner/log-book",
    },
    VIC: {
      name: "Victoria",
      required: true,
      totalHours: 120,
      nightHours: 20,
      summary: "Under 21: 120 hours, including 20 at night.",
      note: "If you are under 21, Victoria asks for at least 120 hours of supervised driving, including 20 hours at night. If you are 21 or older, you do not need a logbook. Learner permits issued before 1 November 2017 needed 10 night hours instead of 20.",
      source:
        "https://transport.vic.gov.au/road-and-active-transport/registration-and-licensing/licences/probationary-licence/prepare-for-your-probationary-licence",
    },
    SA: {
      name: "South Australia",
      required: true,
      totalHours: 75,
      nightHours: 15,
      summary: "75 hours, including 15 at night.",
      note: "South Australia asks every learner for at least 75 hours of supervised driving, including 15 hours at night. Age changes how long you hold your learner’s permit, not the hours.",
      source: "https://mylicence.sa.gov.au/my-car-licence/learners-stage",
    },
    WA: {
      name: "Western Australia",
      required: true,
      totalHours: 50,
      nightHours: 5,
      summary: "Under 25: 50 hours, including 5 at night.",
      note: "If you are under 25, WA asks for at least 50 hours of supervised driving, including 5 hours at night. If you are 25 or older, you do not need to log hours for a car licence.",
      source: "https://transport.wa.gov.au/licensing/drivers-licence/get-a-licence/car/learn-to-drive-log-hours",
    },
    TAS: {
      name: "Tasmania",
      required: true,
      totalHours: 80,
      nightHours: 15,
      summary: "Novice learners: 80 hours, including 15 at night.",
      note: "Novice learners in Tasmania need 80 logbook hours, including 15 at night. Non-novice learners do not need to log hours. If you held an L2 licence before 1 December 2020, the older rule was 50 hours.",
      source: "https://www.platesplus.tas.gov.au/getting_your_licence/summary_of_novice_car_licensing_pathway",
    },
    NT: {
      name: "Northern Territory",
      required: false,
      totalHours: 0,
      nightHours: 0,
      summary: "No set number of required hours.",
      note: "The Northern Territory does not require a logbook or a set number of hours. Official pages still recommend plenty of supervised practice, including about 20 hours to learn the controls and more practice after that.",
      source: "https://nt.gov.au/driving/licence/getting-an-nt-licence/get-your-driver-licence",
    },
    ACT: {
      name: "Australian Capital Territory",
      required: true,
      totalHours: 100,
      nightHours: 10,
      summary: "Under 25: 100 hours, including 10 at night.",
      note: "If your ACT learner licence was issued before you turned 25, you need 100 supervised hours, including 10 at night. If you were 25 or older when it was issued, you need 50 hours, including 5 at night.",
      source: "https://www.accesscanberra.act.gov.au/driving-transport-and-parking/licences/get-your-provisional-driver-licence",
    },
  },
};
