import CartaoPerfil from "./components/CartaoPerfil";
import "./App.css";

function App() {
  return (
    <div className="container">
      <CartaoPerfil
        nome="Ana Silva"
        idade={28}
        profissao="Desenvolvedora Front-end"
        foto="https://i.pravatar.cc/150?img=5"
      />

      <CartaoPerfil
        nome="Carlos Souza"
        idade={35}
        profissao="Designer UX/UI"
        foto="https://i.pravatar.cc/150?img=12"
      />

      <CartaoPerfil
        nome="Mariana Lima"
        idade={24}
        profissao="Analista de Dados"
        foto="https://i.pravatar.cc/150?img=20"
      />
    </div>
  );
}

export default App;
