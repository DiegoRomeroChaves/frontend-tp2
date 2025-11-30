import { useState } from 'react';
import Navbar from '../components/Navbar';
import { useNavigate } from 'react-router-dom';

function Recarga() {
  const [valor, setValor] = useState('');
  const [metodo, setMetodo] = useState('pix');
  const navigate = useNavigate();

  function handleRecarga(e) {
    e.preventDefault();
    if (!valor) {
      alert("Digite um valor");
      return;
    }
    alert(`Recarga de R$ ${valor} via ${metodo.toUpperCase()} realizada!`);
    navigate('/home');
  }

  return (
    <div>
      <Navbar />
      <div className="container mt-4">
        <div className="row justify-content-center">
          <div className="col-md-6">
            <div className="card shadow-sm">
              <div className="card-header bg-success text-white">
                <h4 className="mb-0">Nova Recarga</h4>
              </div>
              <div className="card-body">
                <form onSubmit={handleRecarga}>
                  <div className="mb-3">
                    <label className="form-label">Valor da Recarga (R$)</label>
                    <input 
                      type="number" 
                      className="form-control" 
                      placeholder="0,00"
                      value={valor} 
                      onChange={e => setValor(e.target.value)}
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Forma de Pagamento</label>
                    <select className="form-select" value={metodo} onChange={e => setMetodo(e.target.value)}>
                      <option value="pix">Pix</option>
                      <option value="boleto">Boleto Bancário</option>
                      <option value="cartao">Cartão de Crédito</option>
                    </select>
                  </div>
                  <button type="submit" className="btn btn-success w-100">Confirmar Recarga</button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Recarga;