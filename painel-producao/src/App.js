import './App.css';
import GraficoSetores from './GraficoSetores';

function App() {
  return (
    <div className="app-container">
      {/* Vídeo de fundo */}
      <video
        className="background-video"
        autoPlay
        loop
        muted
        playsInline
      >
        <source src="/video-fundo.mp4" type="video/mp4" />
        Seu navegador não suporta vídeo em HTML5.
      </video>

      {/* Conteúdo principal */}
      <div className="card">
  <h1 style={{ fontSize: "45px", textAlign: "center", color: "BLACK" }}>
    📊 PAINEL DE SEPARAÇÃO T3 HORA A HORA ⏰
  </h1>
  <GraficoSetores />
</div>

      {/* Rodapé piscante */}
      <footer className="footer">
        Desenvolvido por Washington Luiz Silva (CD 590)
      </footer>
    </div>
  );
}

export default App;