import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../services/api';

function Cadastro() {
  const [formData, setFormData] = useState({ nome: '', email: '', senha: '', cpf: '' });
  const navigate = useNavigate();

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  async function handleCadastro(e) {
    e.preventDefault();
    try {
 
      alert('Cadastro realizado com sucesso!');
      navigate('/'); 
    } catch (error) {
      alert('Erro ao cadastrar.');
    }
  }

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <div className="card p-4 shadow-sm" style={{ width: '500px' }}>
        <h2 className="text-center mb-4">Criar Conta</h2>
        <form onSubmit={handleCadastro}>
          <div className="mb-3">
            <label>Nome Completo</label>
            <input name="nome" className="form-control" onChange={handleChange} required />
          </div>
          <div className="mb-3">
            <label>CPF</label>
            <input name="cpf" className="form-control" onChange={handleChange} required />
          </div>
          <div className="mb-3">
            <label>E-mail</label>
            <input name="email" type="email" className="form-control" onChange={handleChange} required />
          </div>
          <div className="mb-3">
            <label>Senha</label>
            <input name="senha" type="password" className="form-control" onChange={handleChange} required />
          </div>
          <button type="submit" className="btn btn-success w-100">Cadastrar</button>
        </form>
        <div className="mt-3 text-center">
          <Link to="/">Voltar para Login</Link>
        </div>
      </div>
    </div>
  );
}

export default Cadastro;