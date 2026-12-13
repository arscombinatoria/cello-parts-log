import React, {useEffect, useRef, useState} from 'react';
import {collect, type Snapshot} from './collect';
import {details, summary} from './fields';
import {copyText, download, jsonText} from './output';
import styles from './styles.module.css';

export default function SystemInfo() {
  const [snapshot, setSnapshot] = useState<Snapshot | null>(null);
  const [message, setMessage] = useState('');
  const [manual, setManual] = useState('');
  const [busy, setBusy] = useState(false);
  const active = useRef<AbortController | null>(null);
  const fallback = useRef<HTMLTextAreaElement>(null);

  async function run(action: 'refresh' | 'copy' | 'save' | 'show') {
    if (active.current) return;
    const operation = new AbortController();
    active.current = operation;
    setBusy(true);
    setManual('');
    setMessage('');
    let text = '';
    try {
      if (action === 'refresh') {
        setSnapshot(null);
        setMessage('取得中');
        const result = await collect(operation.signal);
        if (operation.signal.aborted) return;
        setSnapshot(result);
        setMessage(Object.values(result.fields).includes('取得不可')
          ? '一部の項目を取得できませんでした。' : '取得しました');
      } else if (snapshot) {
        text = action === 'copy' ? copyText(snapshot) : jsonText(snapshot);
        if (action === 'copy') {
          await navigator.clipboard.writeText(text);
          if (!operation.signal.aborted) setMessage('コピーしました');
        } else if (action === 'save') {
          download(text);
          setMessage('保存を開始しました');
        } else {
          setManual(text);
        }
      }
    } catch {
      if (!operation.signal.aborted) {
        setManual(text);
        setMessage(text ? '下の欄から手動でコピーしてください。' : '取得できませんでした。再取得してください。');
      }
    } finally {
      if (active.current === operation) {
        active.current = null;
        setBusy(false);
      }
    }
  }

  useEffect(() => {
    void run('refresh');
    return () => {
      active.current?.abort();
      active.current = null;
    };
  }, []);

  useEffect(() => {
    if (manual) {
      fallback.current?.focus();
      fallback.current?.select();
    }
  }, [manual]);

  function renderGroups(groups: typeof summary) {
    return snapshot && groups.map(({title, rows}) => (
      <section key={title}>
        <h2>{title}</h2>
        <dl>
          {rows.map(([id, label, note]) => (
            <div className={styles.row} key={id}>
              <dt>{label}</dt>
              <dd>{snapshot.fields[id]}<small>{note}</small></dd>
            </div>
          ))}
        </dl>
      </section>
    ));
  }

  return (
    <div className={styles.panel}>
      <div className={styles.actions}>
        <button className="button button--primary" disabled={busy} onClick={() => run('refresh')}>再取得</button>
        <span>取得日時　{snapshot?.capturedAt ?? '—'}</span>
      </div>
      <p>画面の回転やサイズ変更後は再取得してください。</p>
      <div className={styles.actions}>
        <button className="button button--outline button--primary" aria-describedby="copy-note"
          disabled={busy || !snapshot} onClick={() => run('copy')}>情報をコピー</button>
        <span id="copy-note">取得日時、基本情報、表示環境のみ</span>
      </div>
      <div className={styles.actions}>
        <button className="button button--outline button--primary" aria-describedby="save-note"
          disabled={busy || !snapshot} onClick={() => run('save')}>JSONで保存</button>
        <button className="button button--link" disabled={busy || !snapshot}
          onClick={() => run('show')}>JSONを表示</button>
        <span id="save-note">詳細情報を含みます。共有前に内容を確認してください。</span>
      </div>
      <p role="status">{message}</p>
      {manual && <textarea aria-label="手動コピー用のテキスト" ref={fallback} readOnly rows={8} value={manual} />}
      <div aria-busy={busy}>
        {renderGroups(summary)}
        <details hidden={!snapshot}>
          <summary>詳細情報（端末・通信・保存領域・機能・ブラウザ）</summary>
          {renderGroups(details)}
        </details>
      </div>
    </div>
  );
}
