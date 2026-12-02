// Updated Clock
function updateClock() {
    const now = new Date();
    const timeElement = document.getElementById("time");
    const dateElement = document.getElementById("date");

    if (timeElement) {
        timeElement.textContent = now.toLocaleTimeString([], {
            hour: "2-digit", minute: "2-digit", second: "2-digit"
        });
    }
    if (dateElement) {
        dateElement.textContent = now.toLocaleDateString([], {
            year: "numeric", month: "long", day: "numeric"
        });
    }
}
updateClock();
window.setInterval(updateClock, 1000);

// Vision, Mission, and Goals
const vmg = [ {
        vision: "Opol Community College envisions to be an advanced institution through digital innovation, empowering leaders, and shaping entrepreneurs."
    },

    {
        mission: "Opol Community College is dedicated to producing competitive graduates through advanced pedagogies, research, and innovation."
    },

    {
        goals: [
            "Imbued with its Vision and Mission, the OCC aspires to:",
            "Become a digitally driven educational institution in teaching and innovation;",
            "Engage students in research-based instruction aimed at enhancing competitiveness; and",
            "Participate in and support programs that develop leadership and entrepreneurship skills."
        ]
    }
]

// Student Organization
const studentOrganization = [
    {
        name: "Philippine Society of Information Technology Students",
        description: "The Philippine Society of Information Technology Students (PSITS) is a student organization that aims to promote the growth and development of information technology students. It provides opportunities for networking, skill-building, and community engagement.",
        logo: "logo/psits.jpg",
    },

    {
        name: "Central Student Government",
        description: "The Central Student Government (CSG) is the highest governing body of student organizations within the institution. It serves as the voice of the student body and works to promote their interests and well-being.",
        logo: "logo/csg.jpg",
    },

    {
        name: "Katatau Publication",
        description: "Katatau Publication is the official student publication of Opol Community College. It provides a platform for students to express their ideas, opinions, and creativity through various forms of media, including print and digital publications.",
        logo: "logo/katatau.jpg",
    }
]

// Student Organization Function 
function showStudentOrganization() {

    const studentOrganizationElement = document.getElementById("campusLife");
    if (!studentOrganizationElement) return;
    let output = "";
    for (let i = 0; i < studentOrganization.length; i++) {
        output += `
            <article class="content-card organization-card">
                <div class="card-image-wrap"><img src="${studentOrganization[i].logo}" alt="${studentOrganization[i].name}"></div>
                <div class="card-content">
                    <h3>${studentOrganization[i].name}</h3>
                    <p>${studentOrganization[i].description}</p>
                </div>
            </article>
        `;
    }
    studentOrganizationElement.innerHTML = output;
}

// Events
let events = [
    {
        eventName: "Foundation Day Celebration 2026",
        eventDescription: "A celebration of the founding of Opol Community College, featuring various activities and programs to commemorate the institution's history and achievements.",
        eventDate: "August 17, 2026",
        eventImage: [
            "foundation/fd.jpg", "foundation/fd1.jpg", "foundation/fd2.jpg", "foundation/fd3.jpg", "foundation/fd4.jpg", "foundation/fd5.jpg",
            "foundation/fd6.jpg","foundation/fd7.jpg","foundation/fd8.jpg","foundation/fd9.jpg","foundation/fd10.jpg","foundation/fd11.jpg",
            "foundation/fd12.jpg","foundation/fd13.jpg","foundation/fd14.jpg","foundation/fd15.jpg","foundation/fd16.jpg","foundation/fd17.jpg",
            "foundation/fd18.jpg","foundation/fd19.jpg","foundation/fd20.jpg","foundation/fd21.jpg","foundation/fd22.jpg","foundation/fd23.jpg",
            "foundation/fd24.jpg","foundation/fd25.jpg","foundation/fd26.jpg","foundation/fd27.jpg","foundation/fd28.jpg","foundation/fd29.jpg",
            "foundation/fd30.jpg","foundation/fd31.jpg","foundation/fd32.jpg","foundation/fd33.jpg","foundation/fd34.jpg","foundation/fd35.jpg",
            "foundation/fd36.jpg","foundation/fd37.jpg","foundation/fd38.jpg","foundation/fd39.jpg","foundation/fd40.jpg","foundation/fd41.jpg",
            "foundation/fd42.jpg","foundation/fd43.jpg","foundation/fd44.jpg","foundation/fd45.jpg","foundation/fd46.jpg","foundation/fd47.jpg",
            "foundation/fd48.jpg","foundation/fd49.jpg","foundation/fd50.jpg","foundation/fd51.jpg","foundation/fd52.jpg",
        ]
    },

    {
        eventName: "Sandurot 2026",
        eventDescription: "OCC's Department Orientation that welcomes students, introduces their academic programs, and helps them connect with instructors and fellow students.",
        eventDate: "August 13, 2026",
        eventImage: [
            "sandurot/san.jpg","sandurot/san1.jpg",
        ]
    },

    {
        eventName: "Valor 2026",
        eventDescription: "OCC's Department Orientation that welcomes students, introduces their academic programs, and helps them connect with instructors and fellow students.",
        eventDate: [
            {
                day: "Day 1",
                date: "August 12, 2026",
                eventImage: [
                    "valor 1/av.jpg","valor 1/v11.jpg", "valor 1/v12.jpg", "valor 1/v13.jpg", "valor 1/v14.jpg", "valor 1/v15.jpg", 
                    "valor 1/v16.jpg", "valor 1/v17.jpg","valor 1/v18.jpg", "valor 1/v19.jpg", "valor 1/v20.jpg", "valor 1/v21.jpg",
                    "valor 1/v22.jpg", "valor 1/v23.jpg","valor 1/v23.jpg", "valor 1/v24.jpg", "valor 1/v25.jpg", "valor 1/v26.jpg", 
                    "valor 1/v27.jpg", "valor 1/v28.jpg","valor 1/v29.jpg",
                ]
            },
            {
                day: "Day 2",
                date: "August 13, 2026",
                eventImage: [
                    "valor 2/valor day1.jpg", "valor 2/valor day2.jpg", "valor 2/valor day3.jpg", "valor 2/valor day4.jpg", "valor 2/valor day5.jpg",
                    "valor 2/valor day6.jpg", "valor 2/valor day7.jpg", "valor 2/valor day8.jpg", "valor 2/valor day9.jpg", "valor 2/valor day10.jpg",
                    "valor 2/valor day11.jpg", "valor 2/valor day12.jpg", "valor 2/valor day13.jpg", "valor 2/valor day14.jpg", "valor 2/valor day15.jpg",
                    "valor 2/valor day16.jpg", "valor 2/valor day17.jpg", "valor 2/valor day18.jpg", "valor 2/valor day19.jpg", "valor 2/valor day20.jpg",
                    "valor 2/valor day21.jpg", "valor 2/valor day22.jpg", "valor 2/valor day23.jpg", "valor 2/valor day24.jpg", "valor 2/valor day25.jpg",
                    "valor 2/valor day26.jpg", "valor 2/valor day27.jpg", "valor 2/valor day28.jpg", "valor 2/valor day29.jpg", "valor 2/valor day30.jpg",
                ]
            },
            {
                day: "Day 3",
                date: "August 14, 2026",
                eventImage: [
                    "valor 3/valor1.jpg","valor 3/valor2.jpg","valor 3/valor3.jpg","valor 3/valor4.jpg","valor 3/valor5.jpg",
                    "valor 3/valor6.jpg","valor 3/valor7.jpg","valor 3/valor8.jpg","valor 3/valor9.jpg","valor 3/valor10.jpg",
                    "valor 3/valor11.jpg","valor 3/valor12.jpg","valor 3/valor13.jpg","valor 3/valor14.jpg","valor 3/valor15.jpg",
                    "valor 3/valor16.jpg","valor 3/valor17.jpg","valor 3/valor18.jpg","valor 3/valor19.jpg","valor 3/valor20.jpg",
                    "valor 3/valor21.jpg","valor 3/valor22.jpg","valor 3/valor23.jpg","valor 3/valor24.jpg","valor 3/valor25.jpg",
                    "valor 3/valor26.jpg","valor 3/valor27.jpg","valor 3/valor28.jpg","valor 3/valor29.jpg","valor 3/valor30.jpg",
                    "valor 3/valor31.jpg","valor 3/valor32.jpg","valor 3/valor33.jpg","valor 3/valor34.jpg","valor 3/valor35.jpg",
                    "valor 3/valor36.jpg","valor 3/valor37.jpg","valor 3/valor38.jpg","valor 3/vl2.jpg","valor 3/vl3.jpg","valor 3/vl4.jpg",
                    "valor 3/vl5.jpg","valor 3/vl6.jpg","valor 3/vl7.jpg","valor 3/vl8.jpg","valor 3/vl9.jpg","valor 3/vl10.jpg","valor 3/vl11.jpg",
                    "valor 3/vl12.jpg","valor 3/vl13.jpg","valor 3/vl15.jpg","valor 3/vl16.jpg","valor 3/vl17.jpg","valor 3/vl18.jpg",
                    "valor 3/vl19.jpg","valor 3/vl20.jpg","valor 3/vl21.jpg","valor 3/vl22.jpg","valor 3/vl23.jpg","valor 3/vl24.jpg",
                    "valor 3/vl25.jpg","valor 3/vl26.jpg","valor 3/vl27.jpg","valor 3/vl29.jpg","valor 3/vl30.jpg","valor 3/vl31.jpg",
                    "valor 3/vl32.jpg","valor 3/vl33.jpg","valor 3/vl34.jpg","valor 3/vl35.jpg","valor 3/vl36.jpg","valor 3/vl37.jpg",
                    "valor 3/vl38.jpg","valor 3/vl39.jpg","valor 3/vl42.jpg","valor 3/vl43.jpg","valor 3/vl44.jpg",

                ]
            }
        ]
    },

    {
        eventName: "A Night of Aloha 2026",
        eventDescription: "A night filled with smiles, laughter, and memories worth keeping!. Relive the magical moments of A Night of Aloha 2026 as we look back on the fun, excitement, and unforgettable experiences that brought us all together. From the vibrant atmosphere to the genuine connections and friendships formed, every moment made this celebration extra special.",
        eventDate: "August 16, 2026",
        eventImage: [
            "aloha/al.jpg", "aloha/al1.jpg", "aloha/al2.jpg", "aloha/al3.jpg", "aloha/al4.jpg", "aloha/al5.jpg",
            "aloha/al6.jpg", "aloha/al7.jpg", "aloha/al8.jpg", "aloha/al9.jpg", "aloha/al10.jpg", "aloha/al11.jpg",
            "aloha/al12.jpg", "aloha/al13.jpg", "aloha/al14.jpg", "aloha/al15.jpg", "aloha/al16.jpg", "aloha/al17.jpg",
            "aloha/al18.jpg", "aloha/al19.jpg", "aloha/al20.jpg", "aloha/al21.jpg", "aloha/al22.jpg", "aloha/al23.jpg",
            "aloha/al24.jpg", "aloha/al25.jpg", "aloha/al26.jpg", "aloha/al27.jpg", "aloha/al28.jpg", "aloha/al29.jpg",
            "aloha/al30.jpg", "aloha/al31.jpg", "aloha/al32.jpg", "aloha/al33.jpg", "aloha/al34.jpg", "aloha/al35.jpg",
            "aloha/al36.jpg", "aloha/al37.jpg", "aloha/al38.jpg", "aloha/al40.jpg", "aloha/al41.jpg", "aloha/al42.jpg",
            "aloha/al43.jpg", "aloha/al44.jpg", "aloha/al45.jpg", "aloha/al46.jpg", "aloha/al47.jpg", "aloha/al48.jpg",
            "aloha/al49.jpg", "aloha/al50.jpg", "aloha/al51.jpg", "aloha/al52.jpg", "aloha/al53.jpg", "aloha/al54.jpg",
            "aloha/al55.jpg", "aloha/al56.jpg", "aloha/al57.jpg", "aloha/al58.jpg", "aloha/al59.jpg", "aloha/al60.jpg",
            "aloha/al61.jpg", "aloha/al62.jpg", "aloha/al63.jpg", "aloha/al64.jpg", "aloha/al65.jpg",
        ]
    },

    {
        eventName: "ALCUCOA Accreditation Visit 2026",
        eventDescription: "On November 17, 2026, Opol Community College (OCC), led by College President Dr. Neilson D. Bation and Mayor Jayfrancis Bago, warmly welcomed the ALCUCOA accreditation team at Laguindingan Airport. Their arrival marked the beginning of OCC's preparation for the three-day accreditation visit on November 18–20, 2026, as the institution continues its commitment to quality education, academic excellence, and continuous improvement.",
        eventDate: [
            {
                day: "Day 1",
                date: "August 18, 2026",
                eventImage: [
                    "alcu 1/ac1.jpg","alcu 1/ac2.jpg","alcu 1/ac3.jpg","alcu 1/ac4.jpg","alcu 1/ac5.jpg",
                    "alcu 1/ac6.jpg","alcu 1/ac7.jpg","alcu 1/ac8.jpg","alcu 1/al1.jpg","alcu 1/al2.jpg",
                    "alcu 1/al3.jpg","alcu 1/al4.jpg","alcu 1/al5.jpg","alcu 1/al6.jpg","alcu 1/al7.jpg",
                    "alcu 1/al8.jpg","alcu 1/al9.jpg","alcu 1/al10.jpg","alcu 1/al11.jpg","alcu 1/al12.jpg",
                    "alcu 1/al13.jpg","alcu 1/al14.jpg","alcu 1/al15.jpg","alcu 1/al16.jpg","alcu 1/al17.jpg",
                    "alcu 1/al18.jpg","alcu 1/al19.jpg","alcu 1/al20.jpg","alcu 1/al21.jpg",
                ]
            },

            {
                day: "Day 2",
                date: "August 19, 2026",
                eventImage: [
                    "alcu 2/alcu1.jpg","alcu 2/alcu2.jpg", "alcu 2/alcu3.jpg", "alcu 2/alcu4.jpg", "alcu 2/alcu5.jpg", "alcu 2/alcu6.jpg", "alcu 2/alcu7.jpg",
                ]
            },

            {
                day: "Day 3",
                date: "August 20, 2026",
                eventImage: [
                    "alcu 3/alc1.jpg","alcu 3/alc2.jpg","alcu 3/alc3.jpg","alcu 3/alc4.jpg","alcu 3/alc5.jpg","alcu 3/alc6.jpg",
                    "alcu 3/alc7.jpg","alcu 3/alc8.jpg","alcu 3/alc9.jpg","alcu 3/alc10.jpg","alcu 3/alc11.jpg","alcu 3/alc12.jpg",
                ]
            }
        ]
    }
]

// Function of Events
function showEvents() {

    const eventElement = document.getElementById("campusLife");
    if (!eventElement) return;
    let output = "";

    for (let i = 0; i < events.length; i++) {

        output += `
            <article class="content-card event-card">
                <div class="card-content">
                    <span class="section-kicker">OCC CAMPUS EVENT</span>
                    <h3>${events[i].eventName}</h3>
                    <p>${events[i].eventDescription}</p>
        `;

        if (Array.isArray(events[i].eventDate)) {

            for (let j = 0; j < events[i].eventDate.length; j++) {

                let images = events[i].eventDate[j].eventImage;

                output += `
                    <div class="event-day">
                        <p class="event-day-label">
                            ${events[i].eventDate[j].day}
                        </p>

                        <p class="event-date">
                            ${events[i].eventDate[j].date}
                        </p>

                        <div class="carousel">

                            <button class="carousel-button"
                                onclick="changeImage(${i}, ${j}, -1)">
                                &#10094;
                            </button>

                            <img
                                id="eventImage${i}${j}"
                                src="${images[0]}"
                                data-index="0"
                                alt="${events[i].eventName}"
                            >

                            <button class="carousel-button"
                                onclick="changeImage(${i}, ${j}, 1)">
                                &#10095;
                            </button>

                        </div>
                    </div>
                `;
            }

        } else {

            output += `
                <p class="event-date">${events[i].eventDate}</p>
            `;

            if (Array.isArray(events[i].eventImage) &&
                events[i].eventImage.length > 0) {

                output += `
                    <div class="carousel">

                        <button class="carousel-button"
                            onclick="changeImage(${i}, 0, -1)">
                            &#10094;
                        </button>

                        <img
                            id="eventImage${i}"
                            src="${events[i].eventImage[0]}"
                            data-index="0"
                            alt="${events[i].eventName}"
                        >

                        <button class="carousel-button"
                            onclick="changeImage(${i}, 0, 1)">
                            &#10095;
                        </button>

                    </div>
                `;

            } else if (typeof events[i].eventImage === "string" &&
                events[i].eventImage !== "") {

                output += `
                    <img class="event-image"
                        src="${events[i].eventImage}"
                        alt="${events[i].eventName}">
                `;
            }
        }

        output += `
                </div>
            </article>
        `;
    }

    eventElement.innerHTML = output;
}

// Function of all the Images
function changeImage(i, j, direction) {

    let images;
    let imageElement;

    if (Array.isArray(events[i].eventDate)) {

        images = events[i].eventDate[j].eventImage;
        imageElement = document.getElementById(`eventImage${i}${j}`);

    } else {

        images = events[i].eventImage;
        imageElement = document.getElementById(`eventImage${i}`);

    }

    if (!Array.isArray(images) || images.length === 0 || !imageElement) {
        return;
    }

    let currentImage = Number(imageElement.dataset.index || 0);

    currentImage += direction;

    if (currentImage >= images.length) {
        currentImage = 0;
    } else if (currentImage < 0) {
        currentImage = images.length - 1;
    }

    imageElement.src = images[currentImage];
    imageElement.dataset.index = currentImage;
}

// Clubs
let clubs = [
    {
        name: "OCC Responders",
        description: "OCC Responders is a student organization that focuses on emergency response and disaster preparedness. Members are trained in first aid, CPR, and other lifesaving techniques to assist the community during emergencies.",
        logo: "logo/responders.jpg",
    },

    {
        name: "Rack Fitti",
        description: "Rakfiti Dance Troupe is a student organization that promotes the art of dance and cultural expression. Members participate in performances, competitions, and community events to showcase their talent and creativity.",
        logo: "logo/rack fitti.jpg",
    },

    {
        name: "OCC Himig Chorale",
        description: "OCC Himig Chorale is a student organization that focuses on vocal music and choral performance. Members receive training in vocal techniques, music theory, and performance skills to participate in concerts and competitions.",
        logo: "logo/chorale.jpg",
    },

    {
        name: "Ambak Hapak Shuttle Strike",
        description: "Ambak Hapak Shuttle Strike is a student organization that promotes the sport of badminton. Members participate in training sessions, tournaments, and community events to develop their skills and promote physical fitness.",
        logo: "logo/ambak.jpg"
    },

    {
        name: "Bookworms' Haven",
        description: "Bookworms' Haven is a student organization that fosters a love for reading and literature. Members engage in book discussions, literary events, and community outreach programs to promote literacy and a passion for learning.",
        logo: "logo/bookworm.jpg",
    },

    {
        name: "Campo Arcobaleno",
        description: "Campo Arcobaleno is a student organization that celebrates diversity and promotes inclusivity. Members organize events, workshops, and campaigns to raise awareness about social issues and advocate for equality and acceptance.",
        logo: "logo/arcobaleno.jpg",
    },

    {
        name: "Christ Ambassador campus Ministry",
        description: "Christ Ambassador Campus Ministry is a student organization that focuses on spiritual growth and religious activities. Members participate in worship services, Bible studies, and community service projects to strengthen their faith and serve others.",
        logo: "logo/christ.jpg",
    },

    {
        name: "Environmental Conservation Organization",
        description: "Environmental Conservation Organization (ECO) is a student organization that promotes environmental awareness and sustainability. Members engage in activities such as tree planting, clean-up drives, and educational campaigns to protect the environment.",
        logo: "logo/eco.jpg",
    },

    {
        name: "Gawad-Kalasag",
        description: "Gawad-Kalasag is a student organization that focuses on disaster risk reduction and management. Members are trained in emergency response, disaster preparedness, and community resilience to assist during natural disasters and emergencies.",
        logo: "logo/kalasag.jpg",
    },

    {
        name: "International Ambassadors Organization",
        description: "International Ambassadors Organization (IAO) is a student organization that promotes cultural exchange and international understanding. Members participate in events, workshops, and programs that foster global awareness and cross-cultural communication.",
        logo: "logo/international.jpg",
    },

    {
        name: "Kaabag Peer Facilitators",
        description: "Kaabag Peer Facilitators is a student organization that provides peer support and guidance to fellow students. Members are trained in counseling, mentoring, and leadership skills to assist their peers in academic and personal development.",
        logo: "logo/kaabag.jpg",
    },

    {
        name: "OCC Eskrimador",
        description: "OCC Eskrimador is a student organization that promotes the art of Eskrima, a traditional Filipino martial art. Members receive training in self-defense techniques, discipline, and physical fitness to participate in demonstrations and competitions.",
        logo: "logo/eskrimador.jpg",
    },

    {
        name: "OCC Taekwondo Club",
        description: "OCC Taekwondo Club is a student organization that focuses on the practice and promotion of Taekwondo, a Korean martial art. Members receive training in self-defense, discipline, and physical fitness to participate in competitions and demonstrations.",
        logo: "logo/taekwando.jpg",
    },

    {
        name: "Pawn Storm",
        description: "Pawn Storm is a student organization that promotes the game of chess and strategic thinking. Members participate in tournaments, workshops, and community events to develop their skills and promote critical thinking.",
        logo: "logo/pawn.jpg",
    },

    {
        name: "Hampak Kasikas",
        description: "Hampak Kasikas is a student organization that focuses on promoting Filipino culture and heritage. Members engage in cultural performances, workshops, and community events to celebrate and preserve Filipino traditions.",
        logo: "logo/hampak.jpg",
    }
]

// Function of Clubs
function club() {

    const clubElement = document.getElementById("campusLife");
    if (!clubElement) return;
    let output = "";

    for (let i = 0; i < clubs.length; i++) {
        output += `
            <article class="content-card club-card">
                <div class="card-image-wrap"><img src="${clubs[i].logo}" alt="${clubs[i].name}"></div>
                <div class="card-content">
                    <h3>${clubs[i].name}</h3>
                    <p>${clubs[i].description}</p>
                </div>
            </article>
        `;
    }

    clubElement.innerHTML = output;
}

// Admission
const admission = [
    {
        transferee: [
            {
                transcript: "Transcript of Record (TOR) (1 copy Original and 2 Photocopy)",
                honorable: "Honorable Dismissal (1 copy Original and 2 Photocopy)",
                goodMoral: "Certificate of Good Moral (1 copy Original and 2 Photocopy)",
                birthCertificate: "PSA Birth Certificate (1 copy Original and 2 Photocopy)",
                idPictures: "2x2 id pictures (2 pcs)",
                medicalCertificate: "Medical Certificate (1 copy Original and 2 Photocopy)*",
                drugTest: "Negative drug test result (1 copy Original and 2 Photocopy)*",
                envelope: "2 sets Long Brown Envelope with plastic cover",

                importantNotes: [
                    "Important Notes:",
                    "Requirements mark with asterisk (*) may be submitted at later date. All other required documents must be present during enrollment."
                ]
            }
        ],

        requirements: [
            {
                birthCertificate: "PSA Birth Certificate (1 copy Original and 2 Photocopy)",
                reportCard: "High School Report Card or Form 138 (1 copy Original and 2 Photocopy)",
                goodMoral: "Certificate of Good Moral Character (1 copy Original and 2 Photocopy)",

                idPicture: [
                    {
                        id1: "4 pcs 2x2 id picture with white background (recent)",
                        id2: "2 pcs 1x1 id picture with white background (recent)"
                    }
                ],

                marriageCertificate: "PSA marriage certificate (if married) (1 copy Original and 2 Photocopy)",
                policeClearance: "Police Clearance (1 copy Original and 2 Photocopy)",
                medicalCertificate: "Medical Certificate (1 copy Original and 2 Photocopy)*",
                drugTest: "Negative drug test result (1 copy Original and 2 Photocopy)*",
                pen: "2 black ballpens",
                envelope: "2 sets Long Brown Envelope with plastic cover",

                importantNotes: [
                    "Important Notes:",
                    "Requirements mark with asterisk (*) may be submitted at later date. All other required documents must be present during enrollment."
                ]
            }
        ],

    }
]

// This is line where the first result will be erase if you click another button
function clearResults() {
    const doc1 = document.getElementById("doc1");
    const doc2 = document.getElementById("doc2");
    if (doc1) doc1.innerHTML = "";
    if (doc2) doc2.innerHTML = "";
}

function renderRequirements(targetId, items, note) {
    const target = document.getElementById(targetId);
    if (!target || !Array.isArray(items)) return;

    const listItems = items.map(item => `<li>${item}</li>`).join("");
    target.innerHTML = `
        <div class="requirements-card">
            <h3 class="requirements-title">Required Documents</h3>
            <ul class="requirements-list">${listItems}</ul>
            ${note ? `<div class="important-note"><h4>${note[0]}</h4><p>${note[1]}</p></div>` : ""}
        </div>`;
}

// Clear result fror Transferee
function showRm() {
    clearResults();
    const data = admission?.[0]?.transferee?.[0];
    if (!data) return;

    const items = [
        data.transcript, data.honorable, data.goodMoral, data.birthCertificate,
        data.idPictures, data.medicalCertificate, data.drugTest, data.envelope
    ].filter(Boolean);
    renderRequirements("doc1", items, data.importantNotes);
}

// Clear result for Incoming first Year
function showRequirements() {
    clearResults();
    const data = admission?.[0]?.requirements?.[0];
    if (!data) return;

    const items = [
        data.birthCertificate, data.reportCard, data.goodMoral,
        ...(data.idPicture?.[0] ? Object.values(data.idPicture[0]) : []),
        data.marriageCertificate, data.policeClearance, data.medicalCertificate,
        data.drugTest, data.pen, data.envelope
    ].filter(Boolean);
    renderRequirements("doc2", items, data.importantNotes);
}

// Result for Vision
let visionElement = document.getElementById("vision");
if (visionElement) {
    visionElement.innerHTML = `<p class="framework-text">${vmg[0].vision}</p>`;
}

// Result for Mission
let missionElement = document.getElementById("mission");
if (missionElement) {
    missionElement.innerHTML = `<p class="framework-text">${vmg[1].mission}</p>`;
}

// Result for the Goals
let goalsList = document.getElementById("goals");

if (goalsList) {
    let output = "";
    for (let i = 0; i < vmg[2].goals.length; i++) {
        if (i == 0) {
            output += `<p class="goals-intro">${vmg[2].goals[i]}</p><ul class="goals-list">`;
        } else {
            output += `<li>${vmg[2].goals[i]}</li>`;
        }
    }

    output += `</ul>`;
    goalsList.innerHTML = output;
}

// Courses
let course = [
    {
        name: "Bachelor of Science in Information Technology",
        description: "This program focuses on the study of computer systems, software development,and information management. Students will gain knowledge in programming, database management, networking, and cybersecurity.",
    },

    {
        name: "Bachelor of Elementary Education",
        description: "This program is designed for individuals who want to become elementary school teachers. It includes coursework in pedagogy, classroom management, and subject-specific teaching methods.",
    },

    {
        name: "Bachelor of Secondary Education",
        description: "This program is intended for those who wish to teach at the secondary school level. It covers adolescent development, subject-specific teaching methods, and educational psychology."
    },

    {
        name: "Bachelor of Science in Business Administration",
        description: "This program provides students with a comprehensive understanding of business principles and practices. It covers areas such as management, marketing, finance, and entrepreneurship."
    }
]


// Result if you Click the CBA button
const cba = document.getElementById('cba');

let connect1 = `
    <article class="content-card program-card">
        <div class="card-content">
            <span class="section-kicker">ACADEMIC PROGRAM</span>
            <h2>College of Business Administration</h2>
            <strong>${course[3].name}</strong>
            <p>${course[3].description}</p>
            <a class="action-link" href="cba.html">Learn more <span aria-hidden="true">→</span></a>
        </div>
    </article>
`;

if (cba) {
    cba.innerHTML = connect1;
}

// Result if you Click the CIT button
const cit = document.getElementById('cit');

let connect2 = `
    <article class="content-card program-card">
        <div class="card-content">
            <span class="section-kicker">ACADEMIC PROGRAM</span>
            <h2>College of Information Technology</h2>
            <strong>${course[0].name}</strong>
            <p>${course[0].description}</p>
            <a class="action-link" href="cit.html">Learn more <span aria-hidden="true">→</span></a>
        </div>
    </article>
`;

if (cit) {
    cit.innerHTML = connect2;
}

// Result if you Click the CTE button
const cte = document.getElementById('cte');

let connect3 = `
    <article class="content-card program-card">
        <div class="card-content">
            <span class="section-kicker">ACADEMIC PROGRAM</span>
            <h2>College of Teachers Education</h2>
            <strong>${course[1].name}</strong>
            <p>${course[1].description}</p>
            <div class="program-divider"></div>
            <strong>${course[2].name}</strong>
            <p>${course[2].description}</p>
            <a class="action-link" href="cte.html">Learn more <span aria-hidden="true">→</span></a>
        </div>
    </article>
`;

if (cte) {
    cte.innerHTML = connect3;
}