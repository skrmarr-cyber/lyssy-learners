/* Easy-to-update mistakes data. Facts come from research/mistakes.json (last checked 2026-12-31). */
window.LYSSY_MISTAKES = {
  title: "Most-Failed Test Mistakes",
  lastChecked: "31 December 2026",
  lastCheckedIso: "2026-12-31",
  note: "This list combines common mistakes identified by driving instructors and examiners with errors described in official test guides. It is not an official national ranking. The general advice applies across Australia, but each entry names the states or territories whose specific marking rules were checked.",
  unofficialNote: "Lyssy Learners is not an official government app.",
  stateNames: {
    QLD: "Queensland",
    NSW: "New South Wales",
    VIC: "Victoria",
    SA: "South Australia",
    WA: "Western Australia",
    TAS: "Tasmania",
    NT: "Northern Territory",
    ACT: "Australian Capital Territory"
  },
  items: [
    {
      title: "Going over the speed limit",
      line: "Watch the speed signs.",
      icon: "🚦",
      looksLike: "You miss a new speed sign, drive too fast through a school zone during school hours, or don't spot a lower limit at roadworks.",
      avoid: "Look well ahead for speed signs, especially near schools, and glance at your speedometer regularly. Slow down below the limit whenever rain, traffic or other conditions make the full speed unsafe.",
      labels: {
        QLD: ["Instant fail"],
        NSW: ["Fail item"],
        VIC: ["Instant fail"],
        SA: ["Instant fail"],
        WA: ["Instant fail"],
        ACT: ["Fail item"]
      },
      stateNotes: {
        QLD: "In Queensland, speeding is a critical error that ends the test.",
        NSW: "Speeding is a fail in NSW.",
        VIC: "Victoria's 2019 government brochure lists immediate termination for going 5 km/h or more over the limit, going over by any amount for five seconds or more, or speeding at all in an active school zone.",
        SA: "In SA, any breach of road law ends the vehicle on road test.",
        WA: "Speeding is a fail in WA. Transport WA lists speeding among the errors that automatically fail the practical driving assessment.",
        ACT: "Speeding is a fail in the ACT."
      },
      sources: [
        { name: "Queensland Government: Q-SAFE examiner manual (April 2026)", url: "https://www.publications.qld.gov.au/dataset/641f0b53-1cf6-4369-9852-5f1fac9dfcce/resource/d084364f-c22b-49dd-b22b-2f5c96129efd/download/q-safe-qld-driver-licence-assessment-manual.pdf" },
        { name: "Transport for NSW: A Guide to the Driving Test", url: "https://www.nsw.gov.au/sites/default/files/2021-08/guide-to-driving-test.pdf" },
        { name: "Transport WA: Pass the Practical Driving Assessment", url: "https://www.transport.wa.gov.au/licensing/drivers-licence/get-a-licence/learner-driver-resources/pass-pda" },
        { name: "Access Canberra: One off practical driving assessment", url: "https://www.accesscanberra.act.gov.au/driving-transport-and-parking/licences/one-off-practical-driving-assessment" },
        { name: "South Australian Government: Practical driving test", url: "https://www.sa.gov.au/topics/driving-and-transport/licences/tests/practical-driving-test" },
        { name: "Victorian Government: What you need to know about your Drive Test (March 2019 brochure)", url: "https://edge.sitecorecloud.io/stategovernc45d-cftw-production-c9ca/media/Project/TransportWebsite/Forms/what-you-need-to-know-about-your-drive-test.pdf" },
        { name: "ACT legislation: Provisional car licence assessment standards (2020)", url: "https://legislation.act.gov.au/DownloadFile/ni/2020-704/current/PDF/2020-704.PDF" }
      ]
    },
    {
      title: "Rolling through stops or crossing the line",
      line: "Stop fully, behind the line.",
      icon: "🛑",
      looksLike: "Your car is still moving at a stop sign, or you stop past the line or too far away from it.",
      avoid: "Bring the car to a complete stop behind the line.",
      avoidByState: {
        QLD: "Queensland describes the correct stop as being within 1 metre of the stop line, without going over it. The examiner can allow for situations where that isn't practical.",
        NSW: "NSW describes the correct stop as being within 1 metre of the stop line, without going over it.",
        NT: "The NT describes the correct stop as being within 1 metre of the stop line, without going over it."
      },
      labels: {
        QLD: ["Instant fail", "Minor error"],
        NSW: ["Fail item"],
        NT: ["Fail item"],
        ACT: ["Common mistake"]
      },
      stateNotes: {
        QLD: "In Queensland, driving through a stop sign is critical, while stopping only slightly over a stop line can be marked as a smaller, non-critical error.",
        NSW: "In NSW, failing to stop correctly is a fail item.",
        NT: "In the NT, failing to stop correctly is a fail item.",
        ACT: "Access Canberra lists overrunning stop or hold lines as one of the ACT's most common test mistakes."
      },
      sources: [
        { name: "Queensland Government: Q-SAFE examiner manual (April 2026)", url: "https://www.publications.qld.gov.au/dataset/641f0b53-1cf6-4369-9852-5f1fac9dfcce/resource/d084364f-c22b-49dd-b22b-2f5c96129efd/download/q-safe-qld-driver-licence-assessment-manual.pdf" },
        { name: "Transport for NSW: A Guide to the Driving Test", url: "https://www.nsw.gov.au/sites/default/files/2021-08/guide-to-driving-test.pdf" },
        { name: "NT Motor Vehicle Registry: A Guide to the Driving Test (April 2026)", url: "https://nt.gov.au/_media/docs/driving,-transport-and-marine/driver_licenses/get-your-driver-licence/a-guide-to-the-driving-test.pdf" },
        { name: "Access Canberra: One off practical driving assessment", url: "https://www.accesscanberra.act.gov.au/driving-transport-and-parking/licences/one-off-practical-driving-assessment" },
        { name: "GPS Driving School Brisbane: Top reasons for failing the driving test", url: "https://www.gpsdrivingschool.com.au/most-common-driving-test-mistakes/" }
      ]
    },
    {
      title: "Not giving way",
      line: "Wait for a safe gap.",
      icon: "↩️",
      looksLike: "You pull out in front of a car that has priority, turn across the path of a pedestrian, or cut in front of someone when merging.",
      avoid: "Approach intersections slowly enough to stop, and check for pedestrians, bikes and cars in every direction. Only go when there's a safe gap, and look again before moving off after stopping at traffic lights.",
      labels: {
        QLD: ["Instant fail"],
        NSW: ["Fail item"],
        VIC: ["Instant fail"],
        ACT: ["Fail item"],
        NT: ["Fail item"]
      },
      stateNotes: {
        QLD: "Failing to give way is a critical error in Queensland.",
        NSW: "Failing to give way is a fail in NSW.",
        VIC: "In Victoria, failing to give way in a way that forces someone to avoid a crash ends the test.",
        ACT: "Failing to give way is a fail in the ACT.",
        NT: "Failing to give way is a fail in the NT."
      },
      sources: [
        { name: "Queensland Government: Q-SAFE examiner manual (April 2026)", url: "https://www.publications.qld.gov.au/dataset/641f0b53-1cf6-4369-9852-5f1fac9dfcce/resource/d084364f-c22b-49dd-b22b-2f5c96129efd/download/q-safe-qld-driver-licence-assessment-manual.pdf" },
        { name: "Transport for NSW: A Guide to the Driving Test", url: "https://www.nsw.gov.au/sites/default/files/2021-08/guide-to-driving-test.pdf" },
        { name: "ACT legislation: Provisional car licence assessment standards (2020)", url: "https://legislation.act.gov.au/DownloadFile/ni/2020-704/current/PDF/2020-704.PDF" },
        { name: "NT Motor Vehicle Registry: A Guide to the Driving Test (April 2026)", url: "https://nt.gov.au/_media/docs/driving,-transport-and-marine/driver_licenses/get-your-driver-licence/a-guide-to-the-driving-test.pdf" },
        { name: "Victorian Government: What you need to know about your Drive Test (March 2019 brochure)", url: "https://edge.sitecorecloud.io/stategovernc45d-cftw-production-c9ca/media/Project/TransportWebsite/Forms/what-you-need-to-know-about-your-drive-test.pdf" },
        { name: "RACV: RACV highlights tips for learners (May 2025)", url: "https://www.racv.com.au/about-racv/newsroom/learner-tips.html" }
      ]
    },
    {
      title: "Skipping mirrors and head checks",
      line: "Don't skip the head check.",
      icon: "👁️",
      looksLike: "You change lanes, pull out from the kerb or reverse after looking only in your mirrors.",
      avoid: "Build a routine: check your mirrors, signal when needed, then do a quick head check before moving sideways. When reversing, look around through your windows as well as using your mirrors and camera.",
      labels: {
        QLD: ["Minor error", "Can add up", "Instant fail"],
        NSW: ["Fail item"],
        NT: ["Fail item"],
        ACT: ["Fail item"]
      },
      stateNotes: {
        QLD: "In Queensland, missing a shoulder check when changing lanes can be a non-critical error, but missing these checks on six occasions fails the test. Not checking an intersection before entering it, or never physically looking behind you while reversing a normal car, is critical.",
        NSW: "NSW fails learners who repeatedly miss required checks.",
        NT: "The NT fails learners who repeatedly miss required checks.",
        ACT: "The ACT fails learners who repeatedly miss required checks."
      },
      sources: [
        { name: "Queensland Government: Q-SAFE examiner manual (April 2026)", url: "https://www.publications.qld.gov.au/dataset/641f0b53-1cf6-4369-9852-5f1fac9dfcce/resource/d084364f-c22b-49dd-b22b-2f5c96129efd/download/q-safe-qld-driver-licence-assessment-manual.pdf" },
        { name: "Transport for NSW: A Guide to the Driving Test", url: "https://www.nsw.gov.au/sites/default/files/2021-08/guide-to-driving-test.pdf" },
        { name: "NT Motor Vehicle Registry: A Guide to the Driving Test (April 2026)", url: "https://nt.gov.au/_media/docs/driving,-transport-and-marine/driver_licenses/get-your-driver-licence/a-guide-to-the-driving-test.pdf" },
        { name: "ACT legislation: Provisional car licence assessment standards (2020)", url: "https://legislation.act.gov.au/DownloadFile/ni/2020-704/current/PDF/2020-704.PDF" },
        { name: "Access Canberra: One off practical driving assessment", url: "https://www.accesscanberra.act.gov.au/driving-transport-and-parking/licences/one-off-practical-driving-assessment" }
      ]
    },
    {
      title: "Forgetting to indicate, or leaving it on",
      line: "Indicate early. Cancel after.",
      icon: "💡",
      looksLike: "You turn or change lanes without indicating, indicate at the last second, or forget to cancel the indicator afterwards.",
      avoid: "Indicate early enough to give others a warning, indicate when leaving a roundabout where required, and check that the indicator has switched off after you finish turning. Signal for at least five seconds before moving off from a parked position.",
      labels: {
        QLD: ["Can add up", "Instant fail"],
        NSW: ["Can add up"],
        NT: ["Fail item"]
      },
      stateNotes: {
        QLD: "Queensland fails learners who make repeated signalling errors. Queensland counts six signalling errors as a failed test. An incorrect signal that creates a dangerous situation is critical.",
        NSW: "NSW fails learners who make repeated signalling errors.",
        NT: "The NT fails you for three or more signalling errors."
      },
      sources: [
        { name: "Queensland Government: Q-SAFE examiner manual (April 2026)", url: "https://www.publications.qld.gov.au/dataset/641f0b53-1cf6-4369-9852-5f1fac9dfcce/resource/d084364f-c22b-49dd-b22b-2f5c96129efd/download/q-safe-qld-driver-licence-assessment-manual.pdf" },
        { name: "Transport for NSW: A Guide to the Driving Test", url: "https://www.nsw.gov.au/sites/default/files/2021-08/guide-to-driving-test.pdf" },
        { name: "NT Motor Vehicle Registry: A Guide to the Driving Test (April 2026)", url: "https://nt.gov.au/_media/docs/driving,-transport-and-marine/driver_licenses/get-your-driver-licence/a-guide-to-the-driving-test.pdf" }
      ]
    },
    {
      title: "Driving too close to other road users",
      line: "Leave a real gap.",
      icon: "↔️",
      looksLike: "You tailgate the car in front or squeeze past parked cars and cyclists with very little room.",
      avoid: "Pick a fixed object and count the seconds after the car in front passes it until you reach it. Leave extra room in bad weather and when passing cyclists.",
      avoidByState: {
        QLD: "Queensland recommends at least four seconds in built-up areas.",
        NSW: "NSW requires at least three seconds."
      },
      labels: {
        QLD: ["Instant fail", "Can add up"],
        NSW: ["Fail item"]
      },
      stateNotes: {
        QLD: "In Queensland, a gap of one second or less behind another vehicle is critical, as is a gap of less than two seconds in bad conditions. Less serious spacing errors can add up to a fail too.",
        NSW: "Following too closely is a fail in NSW."
      },
      sources: [
        { name: "Queensland Government: Q-SAFE examiner manual (April 2026)", url: "https://www.publications.qld.gov.au/dataset/641f0b53-1cf6-4369-9852-5f1fac9dfcce/resource/d084364f-c22b-49dd-b22b-2f5c96129efd/download/q-safe-qld-driver-licence-assessment-manual.pdf" },
        { name: "Transport for NSW: A Guide to the Driving Test", url: "https://www.nsw.gov.au/sites/default/files/2021-08/guide-to-driving-test.pdf" }
      ]
    },
    {
      title: "Using the wrong lane or turning wide",
      line: "Pick the right lane. Don't swing wide.",
      icon: "🛣️",
      looksLike: "You turn from the wrong lane, cross a solid line, or swing across the centre line or into another lane during a turn.",
      avoid: "Read lane arrows and signs early and move into the correct lane before you reach the turn. Slow down before turning and stay in a permitted lane as you come out of it.",
      labels: {
        QLD: ["Minor error", "Instant fail"],
        NSW: ["Fail item"],
        WA: ["Fail item"],
        ACT: ["Fail item"]
      },
      stateNotes: {
        QLD: "In Queensland, drifting out of position may be a smaller error, but having a third or more of your car unnecessarily on the wrong side during a turn is critical.",
        NSW: "Disobeying lane markings or regulatory signs can fail your test in NSW.",
        WA: "Disobeying lane markings or regulatory signs can fail your test in WA.",
        ACT: "Disobeying lane markings or regulatory signs can fail your test in the ACT."
      },
      sources: [
        { name: "Queensland Government: Q-SAFE examiner manual (April 2026)", url: "https://www.publications.qld.gov.au/dataset/641f0b53-1cf6-4369-9852-5f1fac9dfcce/resource/d084364f-c22b-49dd-b22b-2f5c96129efd/download/q-safe-qld-driver-licence-assessment-manual.pdf" },
        { name: "Transport for NSW: A Guide to the Driving Test", url: "https://www.nsw.gov.au/sites/default/files/2021-08/guide-to-driving-test.pdf" },
        { name: "Transport WA: Pass the Practical Driving Assessment", url: "https://www.transport.wa.gov.au/licensing/drivers-licence/get-a-licence/learner-driver-resources/pass-pda" },
        { name: "ACT legislation: Provisional car licence assessment standards (2020)", url: "https://legislation.act.gov.au/DownloadFile/ni/2020-704/current/PDF/2020-704.PDF" },
        { name: "GPS Driving School Brisbane: Top reasons for failing the driving test", url: "https://www.gpsdrivingschool.com.au/most-common-driving-test-mistakes/" }
      ]
    },
    {
      title: "Driving onto the kerb or hitting something",
      line: "Keep your wheels off the kerb.",
      icon: "🧱",
      looksLike: "During a turn, reverse or park, a wheel goes up onto the kerb, or your car hits another vehicle or object.",
      avoid: "Slow right down for tight turns and parking, and keep checking where your wheels are in relation to the kerb. If you need more room, stop and safely adjust rather than forcing the turn.",
      labels: {
        QLD: ["Instant fail"],
        NSW: ["Fail item"],
        NT: ["Fail item"]
      },
      stateNotes: {
        QLD: "Driving onto the kerb is a critical error in Queensland.",
        NSW: "Driving onto the kerb is a fail in NSW. NSW says merely touching the side of the kerb with your wheels won't fail you.",
        NT: "Driving onto the kerb is a fail in the NT. Hitting the tyres against the side of the kerb during a reverse parallel park or three-point turn can fail you."
      },
      sources: [
        { name: "Queensland Government: Q-SAFE examiner manual (April 2026)", url: "https://www.publications.qld.gov.au/dataset/641f0b53-1cf6-4369-9852-5f1fac9dfcce/resource/d084364f-c22b-49dd-b22b-2f5c96129efd/download/q-safe-qld-driver-licence-assessment-manual.pdf" },
        { name: "Transport for NSW: A Guide to the Driving Test", url: "https://www.nsw.gov.au/sites/default/files/2021-08/guide-to-driving-test.pdf" },
        { name: "NT Motor Vehicle Registry: A Guide to the Driving Test (April 2026)", url: "https://nt.gov.au/_media/docs/driving,-transport-and-marine/driver_licenses/get-your-driver-licence/a-guide-to-the-driving-test.pdf" }
      ]
    },
    {
      title: "Poor parking or refusing to try a manoeuvre",
      line: "Park close. Always have a go.",
      icon: "🅿️",
      looksLike: "You finish a park too far from the kerb or over a parking line, or you tell the examiner you don't want to attempt a task.",
      avoid: "Practise every task in your state's guide until you can do it without help. During the test, park slowly, correct your position safely if needed, and have a go even if a task makes you nervous.",
      labels: {
        QLD: ["Minor error", "Fail item"],
        NSW: ["Fail item"],
        WA: ["Fail item"]
      },
      stateNotes: {
        QLD: "In Queensland, finishing a reverse park 45 cm or more from the kerb is a smaller error. Refusing to attempt part of the test can fail you in Queensland.",
        NSW: "Finishing more than 1 metre from the kerb after parking is a fail in NSW. Refusing to attempt part of the test can fail you in NSW.",
        WA: "Refusing to attempt part of the test can fail you in WA."
      },
      sources: [
        { name: "Queensland Government: Q-SAFE examiner manual (April 2026)", url: "https://www.publications.qld.gov.au/dataset/641f0b53-1cf6-4369-9852-5f1fac9dfcce/resource/d084364f-c22b-49dd-b22b-2f5c96129efd/download/q-safe-qld-driver-licence-assessment-manual.pdf" },
        { name: "Transport for NSW: A Guide to the Driving Test", url: "https://www.nsw.gov.au/sites/default/files/2021-08/guide-to-driving-test.pdf" },
        { name: "Transport WA: Pass the Practical Driving Assessment", url: "https://www.transport.wa.gov.au/licensing/drivers-licence/get-a-licence/learner-driver-resources/pass-pda" },
        { name: "NT Motor Vehicle Registry: A Guide to the Driving Test (April 2026)", url: "https://nt.gov.au/_media/docs/driving,-transport-and-marine/driver_licenses/get-your-driver-licence/a-guide-to-the-driving-test.pdf" }
      ]
    },
    {
      title: "Driving too slowly or waiting when it's safe to go",
      line: "Don't crawl when it's safe to go.",
      icon: "🐢",
      looksLike: "You drive well under the speed limit on a clear road, stop unnecessarily, or miss several safe gaps because you're unsure.",
      avoid: "Speed up smoothly to a safe, legal speed that matches the traffic around you. Once you've checked that it's clear and road rules allow you to go, move off confidently.",
      labels: {
        QLD: ["Minor error", "Instant fail"],
        NSW: ["Fail item"]
      },
      stateNotes: {
        QLD: "Queensland treats some cases as smaller errors, but driving so slowly that you block traffic or create danger is critical.",
        NSW: "NSW lists driving significantly below the limit without needing to, and giving way unnecessarily, among its fail items."
      },
      generalNote: "Holding up other traffic for no good reason can fail your test.",
      sources: [
        { name: "Queensland Government: Q-SAFE examiner manual (April 2026)", url: "https://www.publications.qld.gov.au/dataset/641f0b53-1cf6-4369-9852-5f1fac9dfcce/resource/d084364f-c22b-49dd-b22b-2f5c96129efd/download/q-safe-qld-driver-licence-assessment-manual.pdf" },
        { name: "Transport for NSW: A Guide to the Driving Test", url: "https://www.nsw.gov.au/sites/default/files/2021-08/guide-to-driving-test.pdf" },
        { name: "Monika's Driving School Melbourne: Tips to pass your driving test", url: "https://monikasdrivingschool.com.au/blog/10-tips-to-pass-driving-test-melbourne/" }
      ]
    },
    {
      title: "Losing control or rolling back on a hill",
      line: "Don't roll back on a hill.",
      icon: "⛰️",
      looksLike: "Your car rolls backwards when you start on a hill, the wheels spin, or you coast with the clutch down or the car in neutral.",
      avoid: "Practise hill starts with the handbrake or park brake, and keep control of the brakes while you're stopped. Practise changing gears smoothly so the car stays fully under your control.",
      labels: {
        QLD: ["Instant fail"],
        NSW: ["Fail item"],
        NT: ["Fail item"]
      },
      stateNotes: {
        QLD: "Queensland fails you for critical errors such as losing control of the steering.",
        NSW: "In NSW, rolling back more than 50 cm when moving off is a fail, as are other losses of control.",
        NT: "In the NT, rolling back more than 50 cm when moving off is a fail, as are other losses of control."
      },
      sources: [
        { name: "Queensland Government: Q-SAFE examiner manual (April 2026)", url: "https://www.publications.qld.gov.au/dataset/641f0b53-1cf6-4369-9852-5f1fac9dfcce/resource/d084364f-c22b-49dd-b22b-2f5c96129efd/download/q-safe-qld-driver-licence-assessment-manual.pdf" },
        { name: "Transport for NSW: A Guide to the Driving Test", url: "https://www.nsw.gov.au/sites/default/files/2021-08/guide-to-driving-test.pdf" },
        { name: "NT Motor Vehicle Registry: A Guide to the Driving Test (April 2026)", url: "https://nt.gov.au/_media/docs/driving,-transport-and-marine/driver_licenses/get-your-driver-licence/a-guide-to-the-driving-test.pdf" }
      ]
    },
    {
      title: "Stalling a manual car",
      line: "Keep the car from stalling.",
      icon: "⚙️",
      looksLike: "The engine cuts out when you move off, change gears or stop, and you take a while to get going again.",
      avoid: "Practise smooth clutch control until starts and gear changes feel natural. If you do stall, stay calm and restart safely without delaying traffic.",
      labels: {
        QLD: ["Minor error", "Can add up", "Instant fail"]
      },
      stateNotes: {
        QLD: "In Queensland, one stall is usually a non-critical error. Six stalling errors mean a fail, and stalling in a way that blocks traffic or adds to a dangerous situation is critical."
      },
      sources: [
        { name: "Queensland Government: Q-SAFE examiner manual (April 2026)", url: "https://www.publications.qld.gov.au/dataset/641f0b53-1cf6-4369-9852-5f1fac9dfcce/resource/d084364f-c22b-49dd-b22b-2f5c96129efd/download/q-safe-qld-driver-licence-assessment-manual.pdf" },
        { name: "GPS Driving School Brisbane: Top reasons for failing the driving test", url: "https://www.gpsdrivingschool.com.au/most-common-driving-test-mistakes/" }
      ]
    },
    {
      title: "Needing the examiner to step in",
      line: "Drive so the examiner never steps in.",
      icon: "🧑‍🏫",
      looksLike: "The examiner has to warn you to brake, grab the wheel or use the other pedals to stop something dangerous from happening.",
      avoid: "Look well ahead and slow down early when you see possible hazards, like parked cars, kids near the road or an unclear intersection. Only book your test when you can make these decisions on your own.",
      labels: {
        QLD: ["Instant fail"],
        NSW: ["Fail item"],
        WA: ["Instant fail"]
      },
      stateNotes: {
        QLD: "In Queensland, the critical error behind the examiner stepping in ends the test and means you fail.",
        NSW: "NSW fails you if the testing officer has to give you verbal or physical assistance.",
        WA: "WA automatically fails you if the assessor has to step in or help to avoid danger."
      },
      sources: [
        { name: "Queensland Government: Q-SAFE examiner manual (April 2026)", url: "https://www.publications.qld.gov.au/dataset/641f0b53-1cf6-4369-9852-5f1fac9dfcce/resource/d084364f-c22b-49dd-b22b-2f5c96129efd/download/q-safe-qld-driver-licence-assessment-manual.pdf" },
        { name: "Transport for NSW: A Guide to the Driving Test", url: "https://www.nsw.gov.au/sites/default/files/2021-08/guide-to-driving-test.pdf" },
        { name: "Transport WA: Pass the Practical Driving Assessment", url: "https://www.transport.wa.gov.au/licensing/drivers-licence/get-a-licence/learner-driver-resources/pass-pda" },
        { name: "Access Canberra: One off practical driving assessment", url: "https://www.accesscanberra.act.gov.au/driving-transport-and-parking/licences/one-off-practical-driving-assessment" }
      ]
    },
    {
      title: "Using your phone or not wearing your seatbelt",
      line: "Phone away. Belt on.",
      icon: "📱",
      looksLike: "You check a message while stopped at the lights, or start driving without your seatbelt fastened.",
      avoid: "Put your phone away before the test. Buckle up every time before you move off, and drive the car yourself instead of using cruise control or parking assistance.",
      avoidByState: {
        QLD: "Turn your phone off before the test, as Queensland requires."
      },
      labels: {
        QLD: ["Instant fail"],
        NSW: ["Fail item"],
        NT: ["Fail item"]
      },
      stateNotes: {
        QLD: "Using a mobile phone or not wearing a seatbelt is a critical error in Queensland. Queensland also treats hands-free phone use by learner drivers under 25 as a critical error.",
        NSW: "Using a mobile phone or not wearing a seatbelt is a fail in NSW.",
        NT: "Using a mobile phone or not wearing a seatbelt is a fail in the NT."
      },
      sources: [
        { name: "Queensland Government: Q-SAFE examiner manual (April 2026)", url: "https://www.publications.qld.gov.au/dataset/641f0b53-1cf6-4369-9852-5f1fac9dfcce/resource/d084364f-c22b-49dd-b22b-2f5c96129efd/download/q-safe-qld-driver-licence-assessment-manual.pdf" },
        { name: "Queensland Government: Practical driving tests", url: "https://www.qld.gov.au/transport/licensing/getting/practical-tests" },
        { name: "Transport for NSW: A Guide to the Driving Test", url: "https://www.nsw.gov.au/sites/default/files/2021-08/guide-to-driving-test.pdf" },
        { name: "NT Motor Vehicle Registry: A Guide to the Driving Test (April 2026)", url: "https://nt.gov.au/_media/docs/driving,-transport-and-marine/driver_licenses/get-your-driver-licence/a-guide-to-the-driving-test.pdf" }
      ]
    },
    {
      title: "Turning up with an unsuitable car",
      line: "Check the car before test day.",
      icon: "🔧",
      looksLike: "The brake lights or indicators don't work, the tyres are worn, the registration has expired, or loose objects are rolling around inside.",
      avoid: "A day or two before, check the registration, tyres, lights, indicators, brakes, seatbelts and windows, and secure any loose items. Compare your car with your state's checklist, because each state has its own requirements.",
      labels: {
        QLD: ["Test may stop"],
        NSW: ["Test may stop"],
        WA: ["Test may stop"],
        ACT: ["Test may stop"]
      },
      generalNote: "This usually stops the test from going ahead rather than being scored as a driving error. You may have to pay for another test.",
      stateNotes: {
        QLD: "Queensland can cancel or end the test if the car is unsuitable.",
        NSW: "NSW can cancel or end the test if the car is unsuitable.",
        WA: "WA can cancel or end the test if the car is unsuitable.",
        ACT: "The ACT can cancel or end the test if the car is unsuitable."
      },
      sources: [
        { name: "Queensland Government: Q-SAFE examiner manual (April 2026)", url: "https://www.publications.qld.gov.au/dataset/641f0b53-1cf6-4369-9852-5f1fac9dfcce/resource/d084364f-c22b-49dd-b22b-2f5c96129efd/download/q-safe-qld-driver-licence-assessment-manual.pdf" },
        { name: "Queensland Government: Practical driving tests", url: "https://www.qld.gov.au/transport/licensing/getting/practical-tests" },
        { name: "Transport for NSW: A Guide to the Driving Test", url: "https://www.nsw.gov.au/sites/default/files/2021-08/guide-to-driving-test.pdf" },
        { name: "Transport WA: Pass the Practical Driving Assessment", url: "https://www.transport.wa.gov.au/licensing/drivers-licence/get-a-licence/learner-driver-resources/pass-pda" },
        { name: "Access Canberra: One off practical driving assessment", url: "https://www.accesscanberra.act.gov.au/driving-transport-and-parking/licences/one-off-practical-driving-assessment" }
      ]
    }
  ],
  stateDifferences: {
    QLD: {
      line: "One critical error ends the test.",
      title: "Queensland",
      body: "One critical error ends the Q-SAFE test and means you fail. Smaller, non-critical errors also add up: nine or more means you fail, even though the test continues to the end. Repeating certain smaller errors, such as six signalling errors, also fails the test.",
      sources: [
        { name: "Queensland Government: Q-SAFE examiner manual (April 2026)", url: "https://www.publications.qld.gov.au/dataset/641f0b53-1cf6-4369-9852-5f1fac9dfcce/resource/d084364f-c22b-49dd-b22b-2f5c96129efd/download/q-safe-qld-driver-licence-assessment-manual.pdf" }
      ]
    },
    NSW: {
      line: "You need 90% and no fail items.",
      title: "New South Wales",
      body: "You need at least 90% and no fail items. After most fail items, the test continues so the examiner can assess the rest of your driving, but you can't pass. The examiner can stop the test if there's an obvious danger or you won't cooperate.",
      sources: [
        { name: "Transport for NSW: A Guide to the Driving Test", url: "https://www.nsw.gov.au/sites/default/files/2021-08/guide-to-driving-test.pdf" }
      ]
    },
    VIC: {
      line: "Pass stage one to keep going.",
      title: "Victoria",
      body: "The test has two on-road stages, and you must pass the first to continue to the second. The most serious errors stop the test immediately. Victoria's speeding thresholds for an immediate stop are different from states where any speeding is a fail. This information comes from a Victorian Government brochure dated March 2019; check current VicRoads guidance before your test.",
      sources: [
        { name: "Victorian Government: What you need to know about your Drive Test (March 2019 brochure)", url: "https://edge.sitecorecloud.io/stategovernc45d-cftw-production-c9ca/media/Project/TransportWebsite/Forms/what-you-need-to-know-about-your-drive-test.pdf" }
      ]
    },
    SA: {
      line: "Any road-law breach ends the VORT.",
      title: "South Australia",
      body: "You can take a vehicle on road test (VORT) or complete competency-based training and assessment with an instructor. For the VORT, you need a score of 90% or more, and any breach of road law is an immediate fail that ends the test.",
      sources: [
        { name: "South Australian Government: Practical driving test", url: "https://www.sa.gov.au/topics/driving-and-transport/licences/tests/practical-driving-test" }
      ]
    },
    WA: {
      line: "Some errors automatically fail the test.",
      title: "Western Australia",
      body: "The practical driving assessment includes following directions and doing set exercises. Speeding, disobeying a regulatory sign, not wearing a seatbelt and needing the assessor to help avoid danger are among the errors that automatically fail the test.",
      sources: [
        { name: "Transport WA: Pass the Practical Driving Assessment", url: "https://www.transport.wa.gov.au/licensing/drivers-licence/get-a-licence/learner-driver-resources/pass-pda" }
      ]
    },
    TAS: {
      line: "Seven skills, checked as habits.",
      title: "Tasmania",
      body: "Tasmania assesses seven skills: looking, signalling, flow, movement, path, responsiveness and vehicle management. Assessors expect mirror checks, head checks and signalling to become automatic habits. Check the current Tasmanian guidance for how individual errors affect your result.",
      sources: [
        { name: "Tasmanian Government: Criteria for car driving assessments", url: "https://www.transport.tas.gov.au/licensing/driving_assessments/what_are_the_criteria_for_car_driving_assessments" }
      ]
    },
    ACT: {
      line: "90% plus no mandatory fail items.",
      title: "Australian Capital Territory",
      body: "The one-off government assessment needs at least 90%, and any mandatory fail item means an automatic fail. The examiner decides whether to stop the test depending on how serious the error is. You can also qualify through competency-based training and assessment.",
      sources: [
        { name: "ACT legislation: Provisional car licence assessment standards (2020)", url: "https://legislation.act.gov.au/DownloadFile/ni/2020-704/current/PDF/2020-704.PDF" },
        { name: "Access Canberra: One off practical driving assessment", url: "https://www.accesscanberra.act.gov.au/driving-transport-and-parking/licences/one-off-practical-driving-assessment" }
      ]
    },
    NT: {
      line: "Three signalling errors can fail you.",
      title: "Northern Territory",
      body: "After most fail items, the test continues but you can't pass, similar to NSW. The NT fails you for three or more signalling errors and has its own limits for parking and three-point turns. Dangerous driving can stop the test immediately.",
      sources: [
        { name: "NT Motor Vehicle Registry: A Guide to the Driving Test (April 2026)", url: "https://nt.gov.au/_media/docs/driving,-transport-and-marine/driver_licenses/get-your-driver-licence/a-guide-to-the-driving-test.pdf" }
      ]
    }
  }
};
