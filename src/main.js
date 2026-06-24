fetch("https://isitdownstatus.com/api/v1/status/discord")
  .then((response) => response.json())
  .then((result) => {
    console.log(result);

    const service = result.data.name;
    const status = result.data.status;

    console.log(`${service} is ${status}`);
  })
  .catch((error) => console.error(error));
