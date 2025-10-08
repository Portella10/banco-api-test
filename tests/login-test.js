import http from "k6/http";
import { sleep, check } from "k6";
const postLogin = JSON.parse(open("../fixtures/postLogin.json"));

export const options = {
  stages: [
    { duration: "5s", target: 10 },
    { duration: "20s", target: 10 },
    { duration: "5s", target: 0 },
  ],
  thresholds: {
    http_req_failed: ["rate<0.01"],
    http_req_duration: ["p(95)<3000", "max<5000"],
  },
};

export default function () {
  postLogin.username = "junior.lima";
  console.log(postLogin);
  const url = "http://localhost:3000/login";
  const payload = JSON.stringify(postLogin);

  const params = {
    headers: {
      "Content-Type": "application/json",
    },
  };

  const res = http.post(url, payload, params);

  check(res, {
    "Validando status 200": (r) => r.status === 200,
    "Validando que o token e string": (r) => typeof r.json().token == "string",
  });

  sleep(1);
}
