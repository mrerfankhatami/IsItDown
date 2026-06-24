const services = [
  "discord",
  "vercel",
  "openai",
  "netflix",
  "cloudflare",
  "github",
  "google",
  "youtube",
  "gmail",
  "aws",
  "amazon",
  "spotify",
  "reddit",
  "facebook",
  "firebase",
];

const requests = services.map(
  (service) =>
    fetch(`https://isitdownstatus.com/api/v1/status/${service}`)
      .then((res) => {
        if (!res.ok) throw new Error(service);
        return res.json();
      })
      .catch((e) => console.log(e)), // prevent Promise.all from failing
);

Promise.all(requests).then((results) => {
  const container = document.getElementById("container");

  results.forEach((r) => {
    container.innerHTML += `
  <div class="bg-[#95CCDD] border border-white rounded-3xl h-40 m-5 p-10 flex flex-col justify-center">

    <!-- Top row -->
    <div class="flex justify-between items-center">
     <img src="${r.data.logo_url}" alt="icon" class="rounded-4xl w-10" />
      <p class="font-semibold text-gray-800">
        ${r.data.name}
      </p>

      <p class="font-medium ${
        r.data.status === "operational" ? "text-green-700" : "text-red-700"
      }">
        ${r.data.status}
      </p>
    </div>

    <!-- Bottom row -->
    <div class="flex justify-between items-center mt-3">
      <p class="text-sm text-gray-700 capitalize">
        ${r.data.category}
      </p>

      <p class="text-sm text-gray-700">
        ${r.data.report_count_1h} reports (1h)
      </p>
    </div>

  </div>
`;
  });
});

fetch("https://isitdownstatus.com/api/v1/status/cloudflare")
  .then((request) => request.json())
  .then((request) => console.log(request));
