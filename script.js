const form = document.getElementById("registrationForm");
const submitBtn = document.getElementById("submitBtn");
const successMessage = document.getElementById("successMessage");

const disposableDomains = ["tempmail.com", "mailinator.com"];

const locationData = {
  India: {
    "Andhra Pradesh": ["Visakhapatnam", "Vijayawada", "Guntur", "Nellore", "Tirupati"],
    "Arunachal Pradesh": ["Itanagar", "Naharlagun", "Pasighat", "Tawang"],
    Assam: ["Guwahati", "Silchar", "Dibrugarh", "Jorhat", "Nagaon"],
    Bihar: ["Patna", "Gaya", "Bhagalpur", "Muzaffarpur", "Purnia"],
    Chhattisgarh: ["Raipur", "Bhilai", "Bilaspur", "Korba", "Durg"],
    Goa: ["Panaji", "Vasco da Gama", "Margao", "Mapusa", "Ponda"],
    Gujarat: ["Ahmedabad", "Surat", "Vadodara", "Rajkot", "Gandhinagar"],
    Haryana: ["Gurugram", "Faridabad", "Panipat", "Ambala", "Karnal"],
    "Himachal Pradesh": ["Shimla", "Dharamshala", "Manali", "Kullu", "Solan"],
    Jharkhand: ["Ranchi", "Jamshedpur", "Dhanbad", "Bokaro", "Hazaribagh"],
    Karnataka: ["Bangalore", "Mysore", "Mangalore", "Hubli", "Belgaum"],
    Kerala: ["Thiruvananthapuram", "Kochi", "Kozhikode", "Thrissur", "Kannur"],
    "Madhya Pradesh": ["Bhopal", "Indore", "Gwalior", "Jabalpur", "Ujjain"],
    Maharashtra: ["Mumbai", "Pune", "Nagpur", "Nashik", "Aurangabad"],
    Manipur: ["Imphal", "Thoubal", "Bishnupur", "Churachandpur"],
    Meghalaya: ["Shillong", "Tura", "Jowai", "Nongstoin"],
    Mizoram: ["Aizawl", "Lunglei", "Champhai", "Serchhip"],
    Nagaland: ["Kohima", "Dimapur", "Mokokchung", "Tuensang"],
    Odisha: ["Bhubaneswar", "Cuttack", "Rourkela", "Puri", "Sambalpur"],
    Punjab: ["Chandigarh", "Ludhiana", "Amritsar", "Jalandhar", "Patiala"],
    Rajasthan: ["Jaipur", "Jodhpur", "Udaipur", "Kota", "Ajmer"],
    Sikkim: ["Gangtok", "Namchi", "Gyalshing", "Mangan"],
    "Tamil Nadu": ["Chennai", "Coimbatore", "Madurai", "Tiruchirappalli", "Salem"],
    Telangana: ["Hyderabad", "Warangal", "Nizamabad", "Khammam", "Karimnagar"],
    Tripura: ["Agartala", "Udaipur", "Dharmanagar", "Kailashahar"],
    "Uttar Pradesh": ["Lucknow", "Kanpur", "Varanasi", "Agra", "Noida"],
    Uttarakhand: ["Dehradun", "Haridwar", "Roorkee", "Haldwani", "Nainital"],
    "West Bengal": ["Kolkata", "Howrah", "Durgapur", "Siliguri", "Asansol"],
    Delhi: ["New Delhi", "Delhi Cantonment", "Dwarka", "Rohini"],
    Puducherry: ["Puducherry", "Karaikal", "Mahe", "Yanam"],
    "Jammu and Kashmir": ["Srinagar", "Jammu", "Anantnag", "Baramulla"],
    Ladakh: ["Leh", "Kargil", "Nubra"],
    "Andaman and Nicobar": ["Port Blair", "Diglipur", "Rangat"],
    Chandigarh: ["Chandigarh"],
    "Dadra and Nagar Haveli and Daman and Diu": ["Daman", "Diu", "Silvassa"],
    Lakshadweep: ["Kavaratti", "Agatti", "Minicoy"]
  },
  USA: {
    California: ["Los Angeles", "San Diego", "San Francisco"],
    Texas: ["Austin", "Dallas", "Houston"],
    "New York": ["New York City", "Buffalo", "Albany"],
    Florida: ["Miami", "Orlando", "Tampa"],
    Illinois: ["Chicago", "Springfield", "Naperville"]
  },
  UK: {
    England: ["London", "Manchester", "Birmingham"],
    Scotland: ["Edinburgh", "Glasgow", "Aberdeen"],
    Wales: ["Cardiff", "Swansea", "Newport"],
    "Northern Ireland": ["Belfast", "Derry", "Lisburn"]
  },
  Canada: {
    Ontario: ["Toronto", "Ottawa", "Mississauga"],
    Quebec: ["Montreal", "Quebec City", "Laval"],
    "British Columbia": ["Vancouver", "Victoria", "Surrey"],
    Alberta: ["Calgary", "Edmonton", "Red Deer"]
  },
  Australia: {
    "New South Wales": ["Sydney", "Newcastle", "Wollongong"],
    Victoria: ["Melbourne", "Geelong", "Ballarat"],
    Queensland: ["Brisbane", "Gold Coast", "Cairns"],
    "Western Australia": ["Perth", "Fremantle", "Bunbury"]
  },
  Germany: {
    Bavaria: ["Munich", "Nuremberg", "Augsburg"],
    "North Rhine-Westphalia": ["Cologne", "Dusseldorf", "Dortmund"],
    Berlin: ["Berlin"],
    Hamburg: ["Hamburg"]
  },
  France: {
    "Ile-de-France": ["Paris", "Versailles", "Boulogne-Billancourt"],
    "Provence-Alpes-Cote d'Azur": ["Marseille", "Nice", "Toulon"],
    "Auvergne-Rhone-Alpes": ["Lyon", "Grenoble", "Saint-Etienne"],
    Occitanie: ["Toulouse", "Montpellier", "Nimes"]
  },
  Japan: {
    Tokyo: ["Tokyo", "Shibuya", "Shinjuku"],
    Osaka: ["Osaka", "Sakai", "Higashiosaka"],
    Kyoto: ["Kyoto", "Uji", "Kameoka"],
    Hokkaido: ["Sapporo", "Asahikawa", "Hakodate"]
  },
  Brazil: {
    "Sao Paulo": ["Sao Paulo", "Campinas", "Santos"],
    "Rio de Janeiro": ["Rio de Janeiro", "Niteroi", "Duque de Caxias"],
    Bahia: ["Salvador", "Feira de Santana", "Vitoria da Conquista"],
    "Minas Gerais": ["Belo Horizonte", "Uberlandia", "Contagem"]
  },
  Mexico: {
    "Mexico City": ["Mexico City", "Tlalpan", "Coyoacan"],
    Jalisco: ["Guadalajara", "Zapopan", "Tlaquepaque"],
    "Nuevo Leon": ["Monterrey", "San Nicolas", "Guadalupe"],
    Yucatan: ["Merida", "Valladolid", "Tizimin"]
  }
};

// Country → State → City
document.getElementById("country").addEventListener("change", function () {
  const state = document.getElementById("state");
  const city = document.getElementById("city");
  state.innerHTML = "<option value=''>Select State</option>";
  city.innerHTML = "<option value=''>Select City</option>";
  city.disabled = true;

  if (this.value) {
    state.disabled = false;
    Object.keys(locationData[this.value]).forEach(s => {
      state.innerHTML += `<option value="${s}">${s}</option>`;
    });
  } else {
    state.disabled = true;
  }
});

document.getElementById("state").addEventListener("change", function () {
  const city = document.getElementById("city");
  city.innerHTML = "<option value=''>Select City</option>";

  if (this.value) {
    city.disabled = false;
    const country = document.getElementById("country").value;
    locationData[country][this.value].forEach(c => {
      city.innerHTML += `<option value="${c}">${c}</option>`;
    });
  } else {
    city.disabled = true;
  }
});

// Password strength
document.getElementById("password").addEventListener("input", function () {
  const strength = document.getElementById("strength");
  const val = this.value;

  if (val.length === 0) {
    strength.textContent = "";
    strength.style.background = "";
  } else if (val.length < 6) {
    strength.textContent = "Weak";
    strength.style.color = "#e74c3c";
    strength.style.background = "rgba(231, 76, 60, 0.1)";
  } else if (/[A-Za-z]/.test(val) && /\d/.test(val)) {
    strength.textContent = "Medium";
    strength.style.color = "#f39c12";
    strength.style.background = "rgba(243, 156, 18, 0.1)";
  } 
  if (/[A-Z]/.test(val) && /\d/.test(val) && /[^A-Za-z0-9]/.test(val) && val.length >= 8) {
    strength.textContent = "Strong";
    strength.style.color = "#27ae60";
    strength.style.background = "rgba(39, 174, 96, 0.1)";
  }
  validateForm();
});

// Main Validation
function validateForm() {
  let valid = true;
  document.querySelectorAll(".error").forEach(e => e.textContent = "");
  document.querySelectorAll("input").forEach(i => i.classList.remove("error-border"));

  const firstName = firstNameField("firstName", "First Name required");
  const lastName = firstNameField("lastName", "Last Name required");

  const email = document.getElementById("email").value;
  if (!email || disposableDomains.some(d => email.includes(d))) {
    showError("email", "Invalid or disposable email");
    valid = false;
  }

  const phone = document.getElementById("phone").value;
  if (!phone) {
    showError("phone", "Phone required");
    valid = false;
  }

  if (!document.querySelector("input[name='gender']:checked")) {
    document.getElementById("genderError").textContent = "Gender required";
    valid = false;
  }

  const password = document.getElementById("password").value;
  const confirm = document.getElementById("confirmPassword").value;
  if (password !== confirm || !password) {
    document.getElementById("passwordError").textContent = "Passwords do not match";
    valid = false;
  }

  if (!document.getElementById("terms").checked) {
    document.getElementById("termsError").textContent = "Accept terms";
    valid = false;
  }

  submitBtn.disabled = !valid;
  submitBtn.classList.toggle("enabled", valid);
  return valid;
}

function firstNameField(id, msg) {
  const val = document.getElementById(id).value;
  if (!val) {
    showError(id, msg);
    return false;
  }
  return true;
}

function showError(id, msg) {
  document.getElementById(id).classList.add("error-border");
  document.getElementById(id + "Error").textContent = msg;
}

form.addEventListener("input", validateForm);

form.addEventListener("submit", function (e) {
  e.preventDefault();
  if (validateForm()) {
    // Add button loading state
    submitBtn.innerHTML = '<span>Processing...</span>';
    submitBtn.disabled = true;
    
    // Simulate submission delay
    setTimeout(() => {
      successMessage.textContent = "Registration Successful! Your profile has been submitted successfully.";
      successMessage.style.display = "block";
      form.reset();
      submitBtn.innerHTML = '<span>Create Account</span>';
      submitBtn.disabled = true;
      submitBtn.classList.remove("enabled");
      document.getElementById("strength").textContent = "";
      
      // Hide success message after 5 seconds
      setTimeout(() => {
        successMessage.style.display = "none";
      }, 5000);
    }, 1000);
  }
});
