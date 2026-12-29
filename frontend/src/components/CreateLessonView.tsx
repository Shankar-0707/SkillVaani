import { useRef, useState } from 'react';
import { skillVaaniApi as api } from '@/lib/api';
import type { Lesson, Mode } from '@/types/skillvaani';
import type { UiKey } from '@/lib/i18n';
import { useRecorder, useRequest } from '@/hooks/useRecorder';
import { Icon } from './Icon';
import { Masthead, Kicker, useSession } from './mixtape/Sections';
import { Cassette, Manual } from './mixtape/Artwork';

const tradeKeys = ['ac', 'electrical', 'plumbing', 'tailor', 'phone', 'solar'] as const;
const trades = [
  'AC Repair',
  'Electrical Work',
  'Plumbing',
  'Tailoring',
  'Mobile Repair',
  'Solar Technician',
];
const accept = '.pdf,.png,.jpg,.jpeg,.tif,.tiff,.docx';
const empty = {
  custom: '',
  equipmentType: '',
  brand: '',
  model: '',
  manufacturingYear: '',
  problem: '',
};
export function CreateLessonView({
  mode,
  onGenerated,
}: {
  mode: Mode;
  onGenerated: (lesson: Lesson) => void;
}) {
  const { progress, u, volume } = useSession();
  const languageCode = progress.languageCode;
  const [scan, setScan] = useState(mode === 'document');
  const [promptTrade, setPromptTrade] = useState(trades[0]);
  const [documentTrade, setDocumentTrade] = useState('');
  const trade = scan ? documentTrade : promptTrade;
  const setTrade = scan ? setDocumentTrade : setPromptTrade;
  const [fields, setFields] = useState(empty);
  const [file, setFile] = useState<File>();
  const [type, setType] = useState('mixed');
  const picker = useRef<HTMLInputElement>(null);
  const { loading, run, error, setError } = useRequest(languageCode);
  const mic = useRecorder(
    languageCode,
    (blob) =>
      void run(
        () => api.transcribeAudio(blob, languageCode),
        (r) =>
          setFields((f) => ({
            ...f,
            problem: [f.problem, r.transcript].filter(Boolean).join(' '),
          })),
      ),
    () => setError(u('micError')),
  );
  const disabled = loading || mic.recording || mic.pending;
  function update(k: keyof typeof fields, v: string) {
    setFields((prev) => ({ ...prev, [k]: v }));
  }
  function input(k: keyof typeof fields, key: UiKey, required = false) {
    return (
      <div>
        <input
          id={k}
          required={required}
          placeholder={u(key).split(' (')[0]}
          title={u(key)}
          aria-label={u(key)}
          value={fields[k]}
          onChange={(e) => update(k, e.target.value)}
        />
      </div>
    );
  }
  function choose(next?: File) {
    setError('');
    const name = next?.name.toLowerCase() ?? '';
    if (next && (!next.size || !accept.split(',').some((ext) => name.endsWith(ext)))) {
      setError(u('uploadManualHint') + ' · ' + next.name + ' (' + next.size + ' B)');
      next = undefined;
    }
    if (!next && picker.current) picker.current.value = '';
    setFile(next);
  }
  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (disabled) return;
    const niche = trade === 'other' ? fields.custom.trim() : trade;
    const equipmentType = fields.equipmentType.trim(),
      problem = fields.problem.trim(),
      brand = fields.brand.trim();
    if (scan) {
      if (!file) {
        setError(u('uploadManualTitle'));
        return;
      }
      const form = new FormData();
      form.append('file', file);
      for (const [k, v] of Object.entries({
        languageCode,
        niche,
        equipmentType,
        brand,
        problem,
        contentType: type,
      }))
        if (v) form.append(k, v);
      void run(() => api.generateLessonFromDocument(form), onGenerated);
    } else {
      if (!niche || !equipmentType || !problem) {
        setError(u('selectTrade') + ' · ' + u('specifyEquipment') + ' · ' + u('whatToLearn'));
        return;
      }
      void run(
        () =>
          api.generateLesson({
            languageCode,
            niche,
            equipmentType,
            problem,
            brand: brand || undefined,
            model: fields.model.trim() || undefined,
            manufacturingYear: fields.manufacturingYear.trim() || undefined,
          }),
        onGenerated,
      );
    }
  }
  function fill() {
    setTrade(trades[0]);
    setFields({
      ...empty,
      equipmentType: 'Split AC',
      brand: 'Godrej',
      model: '1.5T R22',
      manufacturingYear: '2011',
      problem: u('tryExample').replace(/^.*?[:：]\s*/, ''),
    });
  }
  return (
    <>
      <Masthead index="CREATE" title={u('createTape')} />
      <div className="columns">
        <form className="panel" onSubmit={submit}>
          <div className="options">
            {[false, true].map((isDoc) => (
              <button
                key={String(isDoc)}
                type="button"
                disabled={disabled}
                aria-pressed={scan === isDoc}
                className={scan === isDoc ? 'active' : ''}
                onClick={() => {
                  setScan(isDoc);
                  setError('');
                }}
              >
                <Icon name={isDoc ? 'scan' : 'mic'} />
                {u(isDoc ? 'scanManualTab' : 'typeProblemTab')}
              </button>
            ))}
          </div>
          <label htmlFor="trade">{u('selectTrade')}</label>
          <select id="trade" value={trade} onChange={(e) => setTrade(e.target.value)}>
            {scan && <option value="">{u('autoTrade')}</option>}
            {trades.map((n, i) => (
              <option key={n} value={n}>
                {u(tradeKeys[i])}
              </option>
            ))}
            <option value="other">{u('addCustomNiche')}</option>
          </select>
          {trade === 'other' && input('custom', 'customNichePlaceholder', !scan)}
          {scan && (
            <>
              <label className="drop">
                <Manual />
                <strong>{u('uploadManualTitle')}</strong>
                <small>PDF · PNG · JPG · TIFF · DOCX</small>
                <input
                  ref={picker}
                  type="file"
                  accept={accept}
                  onChange={(e) => choose(e.target.files?.[0])}
                />
              </label>
              {file && (
                <div className="row">
                  <strong>
                    {file.name} · {Math.ceil(file.size / 1024)} KB
                  </strong>
                  <button type="button" className="link" onClick={() => choose()}>
                    {u('remove')}
                  </button>
                </div>
              )}
              <select
                aria-label={u('uploadManualHint')}
                value={type}
                onChange={(e) => setType(e.target.value)}
              >
                {(['mixed', 'printed', 'handwritten'] as const).map((k) => (
                  <option key={k} value={k}>
                    {u(k)}
                  </option>
                ))}
              </select>
            </>
          )}
          <label htmlFor="equipmentType">{u('specifyEquipment')}</label>
          <div className="pair">
            {input('equipmentType', 'equipPlaceholder', !scan)}
            {input('brand', 'brandPlaceholder')}
            {!scan && (
              <>
                {input('model', 'modelPlaceholder')}
                {input('manufacturingYear', 'yearPlaceholder')}
              </>
            )}
          </div>
          <label htmlFor="problem">{u('whatToLearn')}</label>
          <textarea
            id="problem"
            required={!scan}
            value={fields.problem}
            placeholder={u('problemPlaceholder')}
            onChange={(e) => update('problem', e.target.value)}
          />
          <div className="actions voice-actions">
            <button
              type="button"
              className="pill"
              disabled={loading || mic.pending}
              aria-pressed={mic.recording}
              onClick={mic.toggle}
            >
              <Icon name={mic.recording ? 'stop' : 'mic'} />
              {u(mic.recording ? 'stop' : 'speak')}
            </button>
            {!scan && (
              <button type="button" className="link" disabled={disabled} onClick={fill}>
                {u('tryExample')}
              </button>
            )}
          </div>
          {error && (
            <p className="bad" role="alert">
              {u('retry')} · {error}
            </p>
          )}
          <button className="primary wide" disabled={disabled}>
            {u(
              loading
                ? scan
                  ? 'scanningManualBtn'
                  : 'generatingLessonBtn'
                : scan
                  ? 'scanAndGenerateBtn'
                  : 'generateLessonBtn',
            )}
            <Icon name="arrow" />
          </button>
        </form>
        <section className="panel focus">
          <Kicker>{scan ? 'DOCUMENT AI' : 'VOICE'} / PREVIEW</Kicker>
          {scan ? <Manual /> : <Cassette side="A" volume={volume} />}
          <h2>{u('tape')}</h2>
          <p>
            {[
              scan && file?.name,
              trade === 'other' ? fields.custom : trade && u(tradeKeys[trades.indexOf(trade)]),
              fields.equipmentType,
              fields.brand,
              !scan && fields.model,
              !scan && fields.manufacturingYear,
              fields.problem,
            ]
              .filter(Boolean)
              .join(' · ') || u('needHelpMachineSub')}
          </p>
          <p>
            <span className="tag">A / {u('lessonWord')}</span> {u('listen')} · {u('script')}
          </p>
          <p>
            <span className="tag">B / {u('example')}</span> {u('mobileAsk')} · {u('request')}
          </p>
          <div className="notice" role="status">
            {mic.recording ? u('listeningNow') : scan ? u('uploadManualHint') : u('simpleFlowBody')}
          </div>
        </section>
      </div>
    </>
  );
}
