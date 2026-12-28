import React, { useState, useEffect, useRef } from 'react';
import { listBackups, restoreBackup } from '../utils/autoBackup.js';
import { zeitpunktDatum } from '../utils/datumAnzeige.js';
import { hinweisZeichen } from '../IconSystem.jsx';
import { text, weight, radius, space } from '../config/tokens.js';
import { knopfStil } from './PrimaryButton.jsx';

// Der Rückweg zur automatischen Sicherung (Architektur-Durchsicht 29.11.2026).
// autoBackup.js legt seit jeher alle 12 h einen Schnappschuss an (bis zu 5), aber
// die App bot keinen Weg zurück: listBackups und restoreBackup hatten null Aufrufer.
// Hier stehen sie: eine ruhige Liste, Rückfrage in der Seite, Fokus auf «Abbrechen».
// restoreBackup legt vorher selbst einen Schnappschuss des jetzigen Stands an (K61).

const ZEIT = { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' };

export const AutoSicherungen = ({ palette, t, lang }) => {
  // null = lädt · 'fehler' = nicht lesbar · [] = noch keine · [...] = Liste
  const [liste, setListe] = useState(null);
  const [wartend, setWartend] = useState(null);
  const [status, setStatus] = useState(null);
  const [laeuft, setLaeuft] = useState(false);
  const abbrechenKnopf = useRef(null);
  const ausloeser = useRef(null);

  useEffect(() => {
    let aktiv = true;
    listBackups().then((l) => { if (aktiv) setListe(l === null ? 'fehler' : l); });
    return () => { aktiv = false; };
  }, []);

  // Rückfrage offen: Fokus auf «Abbrechen». Rückfrage zu (abgebrochen oder gescheitert): zurück auf den Knopf,
  // der sie geöffnet hat, sonst fiele der Fokus an den Seitenanfang. Nach Erfolg lädt die Seite neu.
  useEffect(() => {
    if (wartend) { abbrechenKnopf.current?.focus(); return; }
    if (laeuft || !ausloeser.current) return;
    ausloeser.current.focus();
    ausloeser.current = null;
  }, [wartend, laeuft]);

  const zurueckholen = async () => {
    const id = wartend;
    setLaeuft(true);
    setStatus(null);
    const ergebnis = await restoreBackup(id);
    setWartend(null);
    if (ergebnis.success) {
      // laeuft bleibt true bis zum Neuladen: ein zweites Zurückholen in diesem
      // Fenster würde die Kopie vor dem Wiederherstellen überschreiben.
      setStatus({ type: 'success', msg: t('autoSicherung.erfolg') });
      setTimeout(() => window.location.reload(), 1500);
    } else {
      setLaeuft(false);
      setStatus({ type: 'error', msg: t('autoSicherung.fehlerZurueck') });
    }
  };

  const hinweis = (inhalt, rolle) => React.createElement('p', {
    role: rolle, style: { margin: 0, fontSize: text.sm, color: palette.mid, lineHeight: 1.5 },
  }, inhalt);

  let inhalt;
  if (liste === null) {
    inhalt = hinweis(t('autoSicherung.laedt'), 'status');
  } else if (liste === 'fehler') {
    inhalt = hinweis([hinweisZeichen('warning'), ' ', t('autoSicherung.fehlerLesen')], 'alert');
  } else if (liste.length === 0) {
    inhalt = hinweis(t('autoSicherung.leer'));
  } else {
    inhalt = React.createElement('ul', { style: { listStyle: 'none', margin: 0, padding: 0 } },
      liste.map((s) => React.createElement('li', {
        key: s.id,
        style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: space.sm + 'px', padding: space.sm + 'px 0', borderTop: '1px solid ' + palette.border },
      },
        React.createElement('div', { style: { fontSize: text.sm, color: palette.text } },
          zeitpunktDatum(s.createdAt, lang, ZEIT) || s.createdAt,
          React.createElement('span', { style: { color: palette.mid } }, ' · ' + (s.sizeKB < 1 ? '< 1' : s.sizeKB) + ' KB')
        ),
        React.createElement('button', {
          onClick: (e) => { ausloeser.current = e.currentTarget; setStatus(null); setWartend(s.id); },
          disabled: laeuft,
          style: { ...knopfStil(palette, 'neben'), minHeight: '44px', flexShrink: 0 },
        }, t('autoSicherung.zurueckholen'))
      ))
    );
  }

  return React.createElement('div', {
    style: { background: palette.surface, padding: '24px', borderRadius: radius.lg, border: '1px solid ' + palette.border, marginTop: '24px' },
  },
    React.createElement('h3', { style: { margin: '0 0 ' + space.xs + 'px', fontSize: text.body, fontWeight: weight.semi, color: palette.text } }, t('autoSicherung.titel')),
    React.createElement('p', { style: { margin: '0 0 ' + space.md + 'px', fontSize: text.sm, color: palette.mid, lineHeight: 1.5 } }, t('autoSicherung.erklaerung')),
    inhalt,

    wartend && React.createElement('div', {
      role: 'group', 'aria-labelledby': 'auto-sicherung-rueckfrage',
      style: { padding: space.md, background: palette.up, borderRadius: radius.lg, marginTop: '12px', border: '1px solid ' + palette.border },
    },
      React.createElement('p', { id: 'auto-sicherung-rueckfrage', style: { margin: '0 0 ' + space.sm + 'px', fontSize: text.sm, color: palette.text, fontWeight: weight.semi, lineHeight: 1.5 } }, t('autoSicherung.rueckfrage')),
      React.createElement('div', { style: { display: 'flex', gap: space.sm } },
        React.createElement('button', {
          onClick: zurueckholen, disabled: laeuft,
          style: { ...knopfStil(palette, 'gefahr', { gefuellt: true }), flex: 1 },
        }, t('autoSicherung.ja')),
        React.createElement('button', {
          ref: abbrechenKnopf, onClick: () => setWartend(null), disabled: laeuft,
          style: { ...knopfStil(palette, 'neben'), flex: 1 },
        }, t('common.cancel'))
      )
    ),

    status && React.createElement('div', {
      role: status.type === 'error' ? 'alert' : 'status',
      style: { marginTop: '12px', padding: '12px', borderRadius: radius.md, fontSize: text.sm, color: palette.text, background: (status.type === 'error' ? palette.rose : palette.sage) + '22', border: '1px solid ' + (status.type === 'error' ? palette.rose : palette.sage) },
    }, status.type === 'error' && hinweisZeichen('warning'), status.msg)
  );
};

export default AutoSicherungen;
