import { Routes, Route } from 'react-router-dom';
import Login from '../pages/Login';
import Cadastro from '../pages/Cadastro';
import Home from '../pages/Home';
import Extrato from '../pages/Extrato';
import Pagamento from '../pages/Pagamento';
import Recarga from '../pages/Recarga';

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/cadastro" element={<Cadastro />} />
      <Route path="/home" element={<Home />} />
      <Route path="/extrato" element={<Extrato />} />
      <Route path="/pagamento" element={<Pagamento />} />
      <Route path="/recarga" element={<Recarga />} />
    </Routes>
  );
}