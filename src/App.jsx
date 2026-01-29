import { useState, useMemo } from 'react';
import fondImg from './ressources/Fond.png';
import Header from './components/organisms/Header';
import StatsSidebar from './components/organisms/StatsSidebar';
import ImageGrid from './components/ImageGrid';
import FilterToggle from './components/molecules/FilterToggle';
import ProgressBar from './components/atoms/ProgressBar';
import LogDetails from './components/molecules/LogDetails';
import './App.css';

function App() {
  const [activeId, setActiveId] = useState(1);
  const [showLogs, setShowLogs] = useState(false);

  const trainingData = useMemo(() => ({
    1: { 
      progress: 92, 
      stats: { acier: 345, autre: 213 },
      imgCount: 9,
      label: "ACIER, AUTRE, CUIVRE"
    },
    2: { 
      progress: 31, 
      stats: { acier: 120, autre: 85 },
      imgCount: 4,
      label: "ACIER, AUTRE"
    }
  }), []);

  const current = trainingData[activeId];

  const cards = useMemo(() => {
    return Array.from({ length: current.imgCount }, (_, i) => ({
      id: i,
      label: current.label,
      date: "25/05/2022 9:32:02.108",
      imageUrl: fondImg
    }));
  }, [activeId, current]);

  return (
    <div className="app-layout">
      <aside className="sidebar-left">
        <div className="logo">P</div>
        <div className="nav-icons">
        </div>
        <div className="power-icon">⏻</div>
      </aside>

      <main className="main-content">
        <Header id={activeId} />
        
        <div className="scrollable-content" style={{ padding: '24px 32px' }}>
          
          <section style={{ marginBottom: '20px' }}>
            {!showLogs ? (
              <div style={{ marginBottom: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                  <span style={{ fontSize: '11px', fontWeight: '800', color: '#000' }}>
                    APPRENTISSAGE EN COURS
                  </span>
                  <span style={{ fontSize: '11px', fontWeight: '800' }}>{current.progress}%</span>
                </div>
                <ProgressBar progress={current.progress} />
              </div>
            ) : (
              <LogDetails />
            )}

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: showLogs ? '-40px' : '15px', position: 'relative', zIndex: 10 }}>
              <button 
                className="log-btn-secondary"
                onClick={() => setShowLogs(!showLogs)}
              >
                {showLogs ? "RETOUR" : "AFFICHER LES LOGS"}
              </button>
            </div>
          </section>

          {!showLogs && <FilterToggle />}
          <div className="grid-layout" style={{ marginTop: showLogs ? '40px' : '0' }}>
            <ImageGrid data={cards} />
          </div>
        </div>
      </main>

      <StatsSidebar 
        activeId={activeId}
        stats={current.stats}
        onSelect={(id) => {
          setActiveId(id);
        }}
        history={[
          { id: 1, percent: 92, date: "12/01/2022 à 10h20" },
          { id: 2, percent: 31, date: "15/01/2022 à 14h34" }
        ]}
      />
    </div>
  );
}

export default App;