import "./CartaoPerfil.css";

function CartaoPerfil({ nome, idade, profissao, foto }) {
  const handleSeguir = () => {
    alert(`Você está seguindo ${nome}`);
  };

  return (
    <div className="cartao">
      <img src={foto} alt={nome} className="cartao-img" />
      <h2>{nome}</h2>
      <p><strong>Idade:</strong> {idade}</p>
      <p><strong>Profissão:</strong> {profissao}</p>
      <button onClick={handleSeguir}>Seguir</button>
    </div>
  );
}

export default CartaoPerfil;