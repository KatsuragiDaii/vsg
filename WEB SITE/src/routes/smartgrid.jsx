import { createEffect, createMemo, createSignal, For, onCleanup, Show } from 'solid-js';
import ContentLayout from '~/partials/layout/content.layout';
import PageHeader from '~/components/PageHeader';
import { GridIcon, SunIcon, DropIcon, WindIcon } from '~/components/icons';
import GridTrend from '~/components/smartgrid/GridTrend';
import VirtualGridLab from '~/components/smartgrid/VirtualGridLab';
import { UseAuthCtx } from '~/context/auth.context';
import { smartgridApi } from '~/lib/smartgrid-api';
import { SMARTGRID_SOURCES, canManageGrid, canReadGrid, formatGridValue as fmt, sourceName, gridStatus,
  validGridTarget, gridIsFresh, isGridPending, appendGridHistory, gridSeries, gridTime } from '~/lib/smartgrid';
import '~/components/smartgrid/smartgrid.css';

function SourceIcon(props) {
  return props.id === 1 ? <SunIcon class="w-7 h-7" /> : props.id === 0 ? <DropIcon class="w-7 h-7" /> : <WindIcon class="w-7 h-7" />;
}
function Reading(props) {
  return <div class="sg-reading"><dt>{props.label}</dt><dd>{fmt(props.value, props.digits ?? 2)} <small>{props.unit}</small></dd></div>;
}

export default function SmartGrid() {
  const { auth } = UseAuthCtx();
  const [state, setState] = createSignal(null);
  const [fetchedAt, setFetchedAt] = createSignal(0);
  const [clock, setClock] = createSignal(Date.now());
  const [error, setError] = createSignal('');
  const [writeError, setWriteError] = createSignal('');
  const [draft, setDraft] = createSignal('12.00');
  const [edited, setEdited] = createSignal(false);
  const [sending, setSending] = createSignal(false);
  const [history, setHistory] = createSignal([]);
  const [metric, setMetric] = createSignal('vout');
  const allowed = () => canManageGrid(auth()?.role);
  const readable = () => canReadGrid(auth()?.role);
  const snapshot = () => state()?.snapshot;
  const live = () => !error() && gridIsFresh(state(), clock() - fetchedAt());
  const pending = () => sending() || isGridPending(state()?.command);
  const source = id => snapshot()?.sources.find(s => s.id === id);
  const min = () => state()?.limits.minVoltage ?? 5;
  const max = () => state()?.limits.maxVoltage ?? 24;
  const valid = () => validGridTarget(draft(), min(), max());
  const controlsReady = () => allowed() && live() && !pending();
  const unchanged = () => Number(draft()) === snapshot()?.targetVoltage;
  const series = createMemo(() => gridSeries(history(), metric()));
  const unit = () => ({ vout: 'V', iout: 'A', power: 'W' }[metric()]);
  let activeController;
  let session = 0;
  const accept = (value, requestedAt = Date.now()) => {
    if (!state() || value.serverTime >= state().serverTime) {
      setState(value); setFetchedAt(requestedAt); setClock(Date.now());
      if (!edited() && value.snapshot) setDraft(value.snapshot.targetVoltage.toFixed(2));
    }
  };
  createEffect(() => {
    const token = auth()?.token;
    if (!token || !readable()) return;
    const currentSession = ++session;
    const controller = new AbortController();
    activeController = controller;
    let polling = false, disposed = false;
    const poll = async () => {
      if (polling) return;
      polling = true;
      try {
        const requestedAt = Date.now();
        const value = await smartgridApi.state(token, controller.signal);
        if (!disposed) { accept(value, requestedAt); setError(''); }
      } catch (e) { if (!disposed) setError(e.message); }
      finally { polling = false; }
    };
    void poll();
    const pollTimer = setInterval(poll, 2000);
    const clockTimer = setInterval(() => setClock(Date.now()), 500);
    const historyTimer = setInterval(() => setHistory(rows => appendGridHistory(rows, snapshot(), live(), Date.now())), 5000);
    onCleanup(() => {
      disposed = true; controller.abort();
      clearInterval(pollTimer); clearInterval(clockTimer); clearInterval(historyTimer);
      if (session === currentSession) { session++; setState(null); setHistory([]); setSending(false); }
    });
  });
  async function send(kind, value) {
    if (!controlsReady() || (kind === 'target' && (!valid() || unchanged()))) return;
    const currentSession = session;
    setSending(true); setWriteError('');
    try {
      const requestedAt = Date.now();
      const result = await smartgridApi[kind](auth().token, value, activeController?.signal);
      if (currentSession === session) accept(result, requestedAt);
    } catch (e) { if (currentSession === session) setWriteError(e.message); }
    finally { if (currentSession === session) setSending(false); }
  }
  const connectionText = () => error() ? 'API tidak terhubung' : !state() ? 'Memuat status…' : !state().configured ? 'Belum dikonfigurasi'
    : state().telemetryError ? 'Data tidak valid' : live() ? 'Telemetri aktif' : 'Menunggu telemetri';

  return <ContentLayout bg="bg-sisgrid-bg"><div class="sg-page font-poppins">
    <PageHeader title="Smart Grid" icon={<GridIcon class="w-12 h-12" />} />
    <Show when={readable()} fallback={<div class="sg-notice sg-error">Akun ini belum memiliki akses praktikum Smart Grid.</div>}>
      <div class="sg-intro"><p>Monitoring alat, kontrol tegangan, dan praktikum 3D dalam satu koneksi.</p>
        <span class={`sg-pill ${live() ? 'sg-online' : 'sg-neutral'}`}><i />{connectionText()}</span></div>
      <Show when={error()}><div class="sg-notice sg-error" role="alert">{error()}</div></Show>
      <Show when={state() && !state().configured}><div class="sg-notice">Koneksi Smart Grid belum dikonfigurasi. Atur topik telemetri dan perintah pada server sesuai ESP32 atau gateway.</div></Show>
      <Show when={state()?.telemetryError}><div class="sg-notice sg-error" role="alert">{state().telemetryError} Kontrol dinonaktifkan sampai data valid diterima.</div></Show>
      <Show when={snapshot() && !live()}><div class="sg-notice">Data terakhir: {gridTime(snapshot().receivedAt)} WIB. Nilai di bawah belum diperbarui; kontrol menunggu telemetri aktif.</div></Show>

      <Show when={!allowed()}><p class="sg-notice">Akun praktikan dapat memantau alat dan mengatur beban simulasi. Pengiriman target tegangan serta reset alat dilakukan pengelola praktikum.</p></Show>
      <section class="sg-regulation" aria-labelledby="sg-target-heading">
        <div class="sg-control">
          <span class="sg-eyebrow">KONTROL TEGANGAN GLOBAL</span>
          <h2 id="sg-target-heading">Satu target, tiga pembangkit</h2>
          <p>Atur setpoint keluaran konverter menuju beban. Tegangan aktual setiap pembangkit ditampilkan pada Vout.</p>
          <form onSubmit={event => { event.preventDefault(); void send('target', Number(draft())); }}>
            <div class="sg-target-row"><label for="sg-voltage">Target baru <span>(V DC)</span></label>
              <input id="sg-voltage" type="number" inputmode="decimal" min={min()} max={max()} step="0.01"
                value={draft()} disabled={!controlsReady()} aria-describedby="sg-voltage-help" aria-invalid={!valid()}
                onInput={e => { setDraft(e.currentTarget.value); setEdited(true); }} /></div>
            <input type="range" class="sg-slider" aria-label="Atur target tegangan global" min={min()} max={max()} step="0.1"
              value={valid() ? Number(draft()) : min()} disabled={!controlsReady()}
              onInput={e => { setDraft(Number(e.currentTarget.value).toFixed(2)); setEdited(true); }} />
            <div class="sg-range-labels"><span>{min()} V</span><span>Maksimum {max()} V</span></div>
            <div class="sg-action-row"><button type="submit" class="sg-primary" disabled={!controlsReady() || !valid() || unchanged()}>{pending() ? 'Menunggu konfirmasi…' : 'Terapkan tegangan'}</button>
              <span id="sg-voltage-help">{!valid() ? `Masukkan ${min()}–${max()} V, maksimal 2 desimal.` : !live() ? 'Kontrol tersedia bagi pengelola saat telemetri aktif.' : 'Perubahan dikirim setelah tombol ditekan.'}</span></div>
          </form>
          <Show when={writeError()}><p class="sg-inline-error" role="alert">{writeError()}</p></Show>
          <Show when={state()?.command}><div class={`sg-command sg-command-${state().command.status}`} role="status">
            <strong>{state().command.kind === 'target' ? `Target ${fmt(state().command.value / 100)} V` : `Reset FAULT ${sourceName(state().command.value)}`}</strong>
            <span>{state().command.message}</span>
          </div></Show>
        </div>
        <aside class="sg-confirmed">
          <span class="sg-eyebrow">TARGET TERBACA DI ALAT</span>
          <div class="sg-target-number">{fmt(snapshot()?.targetVoltage)} <span>V</span></div>
          <p>{live() ? 'Pembacaan ESP32 aktif' : 'Menunggu data terbaru'}</p>
          <div class="sg-limit"><span>Batas pengaturan website</span><strong>24 V DC</strong></div>
          <p class="sg-explain">Setpoint adalah target pengaturan. Vout menunjukkan hasil pengukuran aktual.</p>
        </aside>
      </section>

      <VirtualGridLab state={state()} elapsedMs={clock() - fetchedAt()} fetchedAt={fetchedAt()} error={error()} />

      <div class="sg-section-heading"><h2>Keluaran pembangkit</h2><span>{snapshot() ? `Pembaruan ${gridTime(snapshot().receivedAt)} WIB` : 'Belum ada pembacaan alat'}</span></div>
      <div class="sg-sources"><For each={SMARTGRID_SOURCES}>{item => <article class="sg-source" style={{ '--source-color': item.color }}>
        <header><span class="sg-source-icon"><SourceIcon id={item.id} /></span><div><h3>{item.name}</h3><p>{item.type}</p></div>
          <span class={`sg-pill ${live() && source(item.id)?.status === 1 ? 'sg-online' : source(item.id)?.status === 2 && live() ? 'sg-fault' : 'sg-neutral'}`}>
            {live() ? gridStatus(source(item.id)?.status) : '—'}</span></header>
        <div class="sg-vout"><span>Tegangan keluaran · Vout</span><strong>{fmt(source(item.id)?.vout)} <small>V</small></strong></div>
        <dl class="sg-readings"><Reading label="Tegangan masuk" value={source(item.id)?.vin} unit="V" />
          <Reading label="Arus keluaran" value={source(item.id)?.iout} unit="A" digits={3} />
          <Reading label="Daya keluaran¹" value={source(item.id)?.power} unit="W" />
          <Reading label="Efisiensi" value={source(item.id)?.efficiency} unit="%" /></dl>
        <footer><span>{!live() ? 'Status belum terkonfirmasi' : source(item.id)?.status === 2 ? 'FAULT terdeteksi' : source(item.id)?.status === 1 ? 'Konverter online' : 'Konverter OFF'}</span>
          <button type="button" class="sg-secondary" aria-label={`Reset FAULT ${item.name}`} disabled={!controlsReady() || source(item.id)?.status !== 2}
            onClick={() => void send('reset', item.id)}>Reset FAULT</button></footer>
      </article>}</For></div>
      <p class="sg-footnote">¹ Daya dihitung dari Vout × Iout. Tegangan ketiga pembangkit tidak dijumlahkan.</p>

      <section class="sg-sharing" aria-labelledby="sg-sharing-heading"><div><h2 id="sg-sharing-heading">Pembagian beban</h2><p>Indikator dan rekomendasi dari alat.</p></div>
        <div><span>Pembangkit overload</span><strong class={live() && snapshot()?.overloadSource !== 99 ? 'sg-alert-text' : ''}>
          {!live() ? 'Belum diketahui' : snapshot()?.overloadSource === 99 ? 'Tidak ada overload' : sourceName(snapshot()?.overloadSource)}</strong></div>
        <div><span>Saran donor</span><strong>{!live() ? 'Belum diketahui' : snapshot()?.suggestedDonor === 99 ? 'Tidak ada saran' : snapshot()?.suggestedDonor === 88 ? 'Semua pembangkit penuh' : sourceName(snapshot()?.suggestedDonor)}</strong></div>
        <p class="sg-sharing-note">Rekomendasi donor ditampilkan dari ESP32; perpindahan beban tidak diperintahkan oleh halaman ini.</p>
      </section>

      <section class="sg-card"><div class="sg-section-heading"><div><h2>Tren keluaran</h2><p>Sampel setiap 5 detik selama halaman dibuka · maksimum 180 sampel · WIB</p></div>
        <div class="sg-tabs" role="group" aria-label="Parameter grafik"><For each={[['vout', 'Tegangan'], ['iout', 'Arus'], ['power', 'Daya']]}>{([key, label]) =>
          <button type="button" aria-pressed={metric() === key} class={metric() === key ? 'is-selected' : ''} onClick={() => setMetric(key)}>{label}</button>}</For></div></div>
        <Show when={history().some(row => !row.gap)} fallback={<div class="sg-empty">Grafik akan muncul setelah sampel pertama diterima dari alat.</div>}>
          <GridTrend series={series()} unit={unit()} />
        </Show>
      </section>

      <details class="sg-card sg-details"><summary>Parameter PID dan proteksi <span>Hanya baca</span></summary>
        <p>Nilai dibaca dari register ESP32. Perubahan tuning dan batas proteksi belum tersedia di halaman ini.</p>
        <div class="sg-table-scroll" tabindex="0" aria-label="Tabel PID dan proteksi"><table><thead><tr><th>Pembangkit</th><th>Kp</th><th>Ki</th><th>Kd</th><th>OVP (V)</th><th>OCP (A)</th></tr></thead>
          <tbody><For each={SMARTGRID_SOURCES}>{item => <tr><th>{item.name}</th><td>{fmt(source(item.id)?.kp, 1)}</td><td>{fmt(source(item.id)?.ki, 1)}</td><td>{fmt(source(item.id)?.kd, 1)}</td><td>{fmt(source(item.id)?.ovp)}</td><td>{fmt(source(item.id)?.ocp, 3)}</td></tr>}</For></tbody></table></div>
      </details>
      <details class="sg-card sg-details"><summary>Referensi panel alat <span>HMI dan cluster beban</span></summary><div class="sg-reference">
        <img src="/images/smartgrid-panel.webp" alt="Referensi panel Smart Grid: HMI, indikator PLTS, PLTMH, PLTB, serta Cluster A, B, dan C" width="266" height="320" loading="lazy" />
        <div><h3>Panel HMI Smart Grid</h3><p>Urutan pembangkit mengikuti panel: PLTS, PLTMH, lalu PLTB. Warna lampu pada foto merupakan referensi fisik, bukan status telemetri saat ini.</p>
          <p>Sembilan beban pada heatmap merupakan simulasi yang memakai Vout pembangkit sebagai acuan aktual. Register alat belum memuat sensor bus beban atau kontrol tiap resistor; perubahan resistansi dan sakelar model tidak mengubah beban fisik.</p></div>
      </div></details>
    </Show>
  </div></ContentLayout>;
}
