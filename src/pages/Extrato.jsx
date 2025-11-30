import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import api from '../services/api';

function Extrato() {
  const [transacoes, setTransacoes] = useState([]);
  const [filtroData, setFiltroData] = useState('');
  const [filtroTipo, setFiltroTipo] = useState('');

  useEffect(() => {
    const dadosFicticios = [
      { id: 1, data: '2023-11-20', descricao: 'Depósito Inicial', valor: 1000, tipo: 'entrada' },
      { id: 2, data: '2023-11-21', descricao: 'Pagamento Conta Luz', valor: -150, tipo: 'saida' },
      { id: 3, data: '2023-11-22', descricao: 'Recarga Celular', valor: -50, tipo: 'saida' },
      { id: 4, data: '2023-11-23', descricao: 'Pix Recebido', valor: 450.50, tipo: 'entrada' },
    ];
    setTransacoes(dadosFicticios);
  }, []);

  async function handleFiltrar() {
    console.log("Filtrando por:", filtroData, filtroTipo);
    
    // Simulação de filtro local
    const dadosFicticios = [
      { id: 1, data: '2023-11-20', descricao: 'Depósito Inicial', valor: 1000, tipo: 'entrada' },
      { id: 2, data: '2023-11-21', descricao: 'Pagamento Conta Luz', valor: -150, tipo: 'saida' },
      { id: 3, data: '2023-11-22', descricao: 'Recarga Celular', valor: -50, tipo: 'saida' },
      { id: 4, data: '2023-11-23', descricao: 'Pix Recebido', valor: 450.50, tipo: 'entrada' },
    ];

    let filtrados = dadosFicticios;

    if (filtroTipo) {
      filtrados = filtrados.filter(t => t.tipo === filtroTipo);
    }
    if (filtroData) {
      filtrados = filtrados.filter(t => t.data === filtroData);
    }

    setTransacoes(filtrados);
  }

  return (
    <div>
      <Navbar />
      <div className="container mt-4">
        <h2>Extrato e Histórico</h2>
        
        <div className="card p-3 my-4 bg-light">
          <h5>Filtros de Pesquisa</h5>
          <div className="row g-3 align-items-end">
            <div className="col-md-4">
              <label className="form-label">Data</label>
              <input 
                type="date" 
                className="form-control" 
                value={filtroData}
                onChange={(e) => setFiltroData(e.target.value)}
              />
            </div>
            <div className="col-md-4">
              <label className="form-label">Tipo de Transação</label>
              <select className="form-select" value={filtroTipo} onChange={(e) => setFiltroTipo(e.target.value)}>
                <option value="">Todas</option>
                <option value="entrada">Entradas (Depósitos)</option>
                <option value="saida">Saídas (Pagamentos)</option>
              </select>
            </div>
            <div className="col-md-4">
              <button className="btn btn-primary w-100" onClick={handleFiltrar}>
                Pesquisar
              </button>
            </div>
          </div>
        </div>

        <table className="table table-striped table-hover shadow-sm">
          <thead className="table-dark">
            <tr>
              <th>Data</th>
              <th>Descrição</th>
              <th>Tipo</th>
              <th>Valor (R$)</th>
            </tr>
          </thead>
          <tbody>
            {transacoes.map((t) => (
              <tr key={t.id}>
                <td>{new Date(t.data + 'T00:00:00').toLocaleDateString('pt-BR')}</td>
                <td>{t.descricao}</td>
                <td>
                  <span className={`badge ${t.tipo === 'entrada' ? 'bg-success' : 'bg-danger'}`}>
                    {t.tipo === 'entrada' ? 'Entrada' : 'Saída'}
                  </span>
                </td>
                <td className={t.tipo === 'entrada' ? 'text-success fw-bold' : 'text-danger fw-bold'}>
                  {t.valor.toFixed(2)}
                </td>
              </tr>
            ))}
            {transacoes.length === 0 && (
              <tr>
                <td colSpan="4" className="text-center">Nenhuma transação encontrada.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Extrato;