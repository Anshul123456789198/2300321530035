async function getToken() {
  const response = await fetch(
    "http://4.224.186.213/evaluation-service/auth",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
  email: "anshul.23b1531068@abes.ac.in",
  name: "anshul kumar",
  rollNo: "2300321530035",
  accessCode: "cXuqht",
  clientID: "b31104aa-f20e-41e1-a63e-e947d717ca31",
  clientSecret: "KxBrJBQSHUVebgRS"
})
    }
  );

  const data = await r ;
  console.log(data);
}

getToken();