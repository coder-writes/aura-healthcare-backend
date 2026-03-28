const fs = require("fs");

const firstNames = [
  "Rishi",
  "Aman",
  "Rahul",
  "Priya",
  "Anjali",
  "Karan",
  "Neha",
  "Arjun",
  "Sneha",
  "Vikas"
];
const lastNames = ["Sharma", "Verma", "Singh", "Yadav", "Gupta", "Mishra", "Tiwari"];
const expertiseList = ["Cardiologist", "Dermatologist", "Orthopedic", "Pediatrician", "Neurologist"];

const districtsUP = [
  "Agra",
  "Aligarh",
  "Ambedkar Nagar",
  "Amethi",
  "Amroha",
  "Auraiya",
  "Ayodhya",
  "Azamgarh",
  "Baghpat",
  "Bahraich",
  "Ballia",
  "Balrampur",
  "Banda",
  "Barabanki",
  "Bareilly",
  "Basti",
  "Bhadohi (Sant Ravidas Nagar)",
  "Bijnor",
  "Budaun",
  "Bulandshahr",
  "Chandauli",
  "Chitrakoot",
  "Deoria",
  "Etah",
  "Etawah",
  "Farrukhabad",
  "Fatehpur",
  "Firozabad",
  "Gautam Buddha Nagar (Noida)",
  "Ghaziabad",
  "Ghazipur",
  "Gonda",
  "Gorakhpur",
  "Hamirpur",
  "Hapur (Panchsheel Nagar)",
  "Hardoi",
  "Hathras",
  "Jalaun",
  "Jaunpur",
  "Jhansi",
  "Kannauj",
  "Kanpur Dehat",
  "Kanpur Nagar",
  "Kasganj",
  "Kaushambi",
  "Kheri (Lakhimpur Kheri)",
  "Kushinagar",
  "Lalitpur",
  "Lucknow",
  "Maharajganj",
  "Mahoba",
  "Mainpuri",
  "Mathura",
  "Mau",
  "Meerut",
  "Mirzapur",
  "Moradabad",
  "Muzaffarnagar",
  "Pilibhit",
  "Pratapgarh",
  "Prayagraj",
  "Raebareli",
  "Rampur",
  "Saharanpur",
  "Sambhal",
  "Sant Kabir Nagar",
  "Shahjahanpur",
  "Shamli",
  "Shravasti",
  "Siddharthnagar",
  "Sitapur",
  "Sonbhadra",
  "Sultanpur",
  "Unnao",
  "Varanasi"
];

const doctors = [];

for (let i = 1; i <= 1200; i++) {
  const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
  const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
  const district = districtsUP[Math.floor(Math.random() * districtsUP.length)];
  const expertise = expertiseList[Math.floor(Math.random() * expertiseList.length)];

  doctors.push({
    firstName,
    lastName,
    email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}${i}@example.com`,
    phone: `9${Math.floor(100000000 + Math.random() * 900000000)}`,
    password: "Doctor@123",
    expertise,
    state: "Uttar Pradesh",
    district,
    experience: Math.floor(Math.random() * 20) + 1,
    consultationFee: Math.floor(Math.random() * 1000) + 300,
    about: `${expertise} with ${Math.floor(Math.random() * 20) + 1} years of experience.`
  });
}

fs.writeFileSync("doctors.json", JSON.stringify(doctors, null, 2));

console.log("✅ 1200 Doctors Generated!");