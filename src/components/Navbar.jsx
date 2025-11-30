import { Link, useNavigate } from 'react-router-dom';

function Navbar() {
  const navigate = useNavigate();

  function handleLogout() {
    // Aqui limparíamos os dados da sessão
    navigate('/');
  }

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary mb-4">
      <div className="container">
        <Link className="navbar-brand" to="/home">Minha Carteira</Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/home">Início</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/extrato">Extrato</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/recarga">Recarga</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/pagamento">Pagamento</Link>
            </li>
          </ul>
          <button onClick={handleLogout} className="btn btn-outline-light btn-sm">Sair</button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;