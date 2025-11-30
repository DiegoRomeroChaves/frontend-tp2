import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import api from '../services/api';

function Home() {
  const [saldo, setSaldo] = useState(0);
  const [usuario, setUsuario] = useState("Usuário");

  useEffect(() => {
  
    
   
    setSaldo(1250.50);
    setUsuario("Diego"); 
  }, []);

  return (
    <div>
      <Navbar />
      <div className="container">
        <h2 className="mb-4">Olá, {usuario}!</h2>
        
        {}
        <div className="card text-white bg-success mb-3" style={{ maxWidth: '18rem' }}>
          <div className="card-header">Seu Saldo</div>
          <div className="card-body">
            <h1 className="card-title">R$ {saldo.toFixed(2)}</h1>
            <p className="card-text">Disponível para uso imediato.</p>
          </div>
        </div>

        {}
        <h4 className="mt-4">O que você deseja fazer?</h4>
        <div className="row mt-3">
          <div className="col-md-4 mb-3">
            <div className="card shadow-sm text-center p-4">
              <h5>💸 Realizar Pagamento</h5>
              <p className="text-muted">Pague contas ou transfira</p>
            </div>
          </div>
          <div className="col-md-4 mb-3">
            <div className="card shadow-sm text-center p-4">
              <h5>💰 Fazer Recarga</h5>
              <p className="text-muted">Adicione dinheiro à carteira</p>
            </div>
          </div>
          <div className="col-md-4 mb-3">
            <div className="card shadow-sm text-center p-4">
              <h5>📄 Ver Extrato</h5>
              <p className="text-muted">Consulte seu histórico</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;