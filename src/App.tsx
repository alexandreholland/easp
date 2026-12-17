import React from 'react';
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { EaspProvider } from './context/EaspContext';
import { PrototypeBar } from './components/PrototypeBar';
import { Toast } from './components/Toast';
import { Tela1Coordenadoria } from './screens/Tela1Coordenadoria';
import { Tela2Carteira } from './screens/Tela2Carteira';
import { Tela3PastaCaso } from './screens/Tela3PastaCaso';
import { Tela4AgendamentoWhatsApp } from './screens/Tela4AgendamentoWhatsApp';
import { Tela5EntrevistaModular } from './screens/Tela5EntrevistaModular';
import { Tela6Roteirizacao } from './screens/Tela6Roteirizacao';
import { Tela7EditorLaudo } from './screens/Tela7EditorLaudo';
import { Tela8TabletLista } from './screens/Tela8TabletLista';
import { Tela9TabletFormulario } from './screens/Tela9TabletFormulario';

export const App: React.FC = () => {
  return (
    <HashRouter>
      <EaspProvider>
        <div className="h-screen flex flex-col overflow-hidden bg-surface">
          <PrototypeBar />
          <div className="flex-1 overflow-y-auto">
            <Routes>
              <Route path="/" element={<Navigate to="/carteira" replace />} />
              <Route path="/coordenadoria" element={<Tela1Coordenadoria />} />
              <Route path="/carteira" element={<Tela2Carteira />} />
              <Route path="/caso" element={<Tela3PastaCaso />} />
              <Route path="/agendamento" element={<Tela4AgendamentoWhatsApp />} />
              <Route path="/entrevista" element={<Tela5EntrevistaModular />} />
              <Route path="/roteiro" element={<Tela6Roteirizacao />} />
              <Route path="/laudo" element={<Tela7EditorLaudo />} />
              <Route path="/mobile" element={<Tela8TabletLista />} />
              <Route path="/mobile/visita" element={<Tela9TabletFormulario />} />
              <Route path="*" element={<Navigate to="/carteira" replace />} />
            </Routes>
          </div>
          <Toast />
        </div>
      </EaspProvider>
    </HashRouter>
  );
};

export default App;
