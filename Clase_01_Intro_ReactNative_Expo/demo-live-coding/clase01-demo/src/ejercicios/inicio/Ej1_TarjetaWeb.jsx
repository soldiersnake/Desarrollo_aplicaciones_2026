// EJERCICIO 1 — Traducí este componente de React WEB a React NATIVE.
// ⚠️ Este archivo NO corre en React Native: es el punto de partida.
import { useState } from 'react';
import './TarjetaWeb.css';

export default function TarjetaWeb() {
  const [done, setDone] = useState(false);

  return (
    <div className="card">
      <h2 className="card-title">Estudiar React Native</h2>
      <p className="card-desc">Leer la unidad 1 y armar el entorno con Expo.</p>
      <span className={done ? 'badge badge-done' : 'badge'}>
        {done ? 'Completada' : 'Pendiente'}
      </span>
      <button onClick={() => setDone(!done)}>
        {done ? 'Marcar pendiente' : 'Marcar completada'}
      </button>
    </div>
  );
}

/* TarjetaWeb.css
.card { background:#fff; padding:16px; border-radius:12px; box-shadow:0 2px 8px rgba(0,0,0,.1); width:300px; }
.card-title { font-size:20px; margin:0 0 8px; }
.card-desc { color:#555; }
.badge { display:inline-block; padding:4px 10px; border-radius:999px; background:#FDE68A; }
.badge-done { background:#BBF7D0; }
*/
