import http from "k6/http";
import { sleep, check } from "k6";
import { obterToken } from "../helpers/autenticacao.js";

export const options = {
  iterations: 1,
};

export default function () {
  let token = obterToken();

  const url = "http://localhost:3000/transferencias";

  const payload = JSON.stringify({
    contaOrigem: 1,
    contaDestino: 2,
    valor: 10.0,
    token: "",
  });

  const params = {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  };
  const res = http.post(url, payload, params);
  console.log(res.body);
  check(res, { "status is 201": (res) => res.status === 201 });
  sleep(1);
}
