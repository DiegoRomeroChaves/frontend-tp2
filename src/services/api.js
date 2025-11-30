import axios from "axios";

// Cria a conexão com o back-end
const api = axios.create({
  // IMPORTANTE: Se seu back-end rodar em outra porta (ex: 8080), mude aqui.
  baseURL: "http://localhost:3000", 
});

export default api;