import { useLiveStats, formatNumber } from './hooks/useLiveStats';
import './App.css';
import ligue180Logo from './assets/images/ligue-180.svg';

function App() {
  const stats = useLiveStats();

  return (
    <div className="container">
      <div className="content">
        {/* Seção do tempo decorrido em 2026 */}
        <div className="time-section">
          <p className="time-label">Em 2026 já se passaram</p>
          <div className="time-value">
            <div className="time-line">
              <span className="time-number">{stats.elapsedTime.months}</span>
              <span className="time-unit">{stats.elapsedTime.months === 1 ? ' mês' : ' meses'}</span>
              <span className="time-separator">, </span>
              <span className="time-number">{stats.elapsedTime.days}</span>
              <span className="time-unit">{stats.elapsedTime.days === 1 ? ' dia' : ' dias'}</span>
              <span className="time-separator">,</span>
            </div>
            <div className="time-line">
              <span className="time-number">{stats.elapsedTime.hours.toString().padStart(2, '0')}</span>
              <span className="time-unit">{stats.elapsedTime.hours === 1 ? ' hora' : ' horas'}</span>
              <span className="time-separator">, </span>
              <span className="time-number">{stats.elapsedTime.minutes.toString().padStart(2, '0')}</span>
              <span className="time-unit">{stats.elapsedTime.minutes === 1 ? ' minuto' : ' minutos'}</span>
              <span className="time-separator"> e </span>
              <span className="time-number">{stats.elapsedTime.seconds.toString().padStart(2, '0')}</span>
              <span className="time-unit">{stats.elapsedTime.seconds === 1 ? ' segundo' : ' segundos'}</span>
              <span className="time-separator">.</span>
            </div>
          </div>
        </div>

        {/* Seção "E desde então:" */}
        <div className="stats-section">
          <p className="stats-intro">E desde então:</p>

          {/* Tweets */}
          <div className="stat-item">
            <div className="stat-number">{formatNumber(stats.tweets)}</div>
            <div className="stat-label">Tweets foram feitos.</div>
          </div>

          {/* Google Searches */}
          <div className="stat-item">
            <div className="stat-number">{formatNumber(stats.googleSearches)}</div>
            <div className="stat-label">Pesquisas no Google foram feitas.</div>
          </div>

          {/* Emails */}
          <div className="stat-item">
            <div className="stat-number">{formatNumber(stats.emails)}</div>
            <div className="stat-label">E-mails foram enviados.</div>
          </div>

          {/* Feminicídios - Destaque */}
          <div className="stat-item highlight">
            <div className="stat-number feminicidio-number">{formatNumber(stats.feminicidios)}</div>
            <div className="stat-label feminicidio-label">
              Mulheres foram vítimas de<br />
              feminicídio no Brasil.
            </div>
          </div>
        </div>

        {/* Mensagem de conscientização */}
        <div className="message-section">
          <p className="message">
            Enquanto você vive sua vida,<br />
            uma mulher perde a dela.
          </p>
        </div>

        {/* Logo Ligue 180 */}
        <div className="logo-section">
          <img src={ligue180Logo} alt="Ligue 180 - Central de Atendimento à Mulher" className="logo-svg" />
        </div>
      </div>
    </div>
  );
}

export default App;
