import { useState } from 'react';
import Navbar from '../components/Navbar';
import { useNavigate } from 'react-router-dom';

function Pagamento() {
  const [valor, setValor] = useState('');
  const [chave, setChave] = useState('');
  const navigate = useNavigate();

  function handlePagamento(e) {
    e.preventDefault();
    if (!valor || !chave) {
      alert("Preencha todos os campos");
      return;
    }
    alert(`Pagamento de R$ ${valor} para ${chave} realizado com sucesso!`);
    navigate('/home');
  }

  return (
    <div>
      <Navbar />
      <div className="container mt-4">
        <div className="row justify-content-center">
          <div className="col-md-6">
            <div className="card shadow-sm">
              <div className="card-header bg-danger text-white">
                <h4 className="mb-0">Realizar Pagamento</h4>
              </div>
              <div className="card-body">
                <form onSubmit={handlePagamento}>
                  <div className="mb-3">
                    <label className="form-label">Chave Pix ou Código de Barras</label>
                    <input 
                      type="text" 
                      className="form-control" 
                      placeholder="CPF, Email ou Código"
                      value={chave} 
                      onChange={e => setChave(e.target.value)}
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Valor (R$)</label>
                    <input 
                      type="number" 
                      className="form-control" 
                      placeholder="0,00"
                      value={valor} 
                      onChange={e => setValor(e.target.value)}
                    />
                  </div>
                  <button type="submit" className="btn btn-danger w-100">Confirmar Pagamento</button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Pagamento;