async function registerUser() {
  const url = "http://4.224.186.213/evaluation-service/register";

  const payload = {
    email: "anshul.23b1531068@abes.ac.in",
    name: "Anshul Kumar",
    mobileNo: "9310427413",
    githubUsername: "Anshul123456789198",
    rollNo: "2300321530035",
    accessCode: "cXuqht"
  };

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    const data = await response.json();
    console.log("CRITICAL - SAVE THIS IMMEDIATELY:");
    console.log(data);

  } catch (error) {
    console.error("Error registering:", error);
  }
}

registerUser();