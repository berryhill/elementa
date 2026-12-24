'use client';

import { useRef, useState } from 'react';
import { copy, ticketTiers, type Locale, type TicketTier } from '@/content/festival';

export default function TicketBoxOffice({
  lang,
  checkoutUrl,
}: {
  lang: Locale;
  checkoutUrl?: string;
}) {
  const t = copy[lang];
  const dialog = useRef<HTMLDialogElement>(null);
  const lastTrigger = useRef<HTMLButtonElement | null>(null);
  const [selected, setSelected] = useState<TicketTier>(ticketTiers[0]);

  function openTier(tier: TicketTier, button: HTMLButtonElement) {
    lastTrigger.current = button;
    setSelected(tier);
    if (!dialog.current || dialog.current.open) return;
    dialog.current.showModal();
    dialog.current.querySelector<HTMLElement>('.tix-modal-close')?.focus();
  }

  function close() {
    dialog.current?.close();
  }

  function openMailingList() {
    dialog.current?.close();
    const signupBtn = document.getElementById('email-open') as HTMLButtonElement | null;
    signupBtn?.click();
  }

  return (
    <>
      <div className="m-boxoffice">
        {ticketTiers.map(tier => (
          <div key={tier.id} className="m-tix-row" data-tier={tier.id} data-status={tier.status}>
            <div>
              <small className={`m-tier-eyebrow ${tier.accent}`}>{tier.eyebrow[lang]}</small>
              <h3>{tier.name[lang]}</h3>
            </div>
            <div className="inc">{tier.summary[lang]}</div>
            <div className="usd">
              ${tier.baseUsd}
              <span className="fee-sub">{t.feeFormat(tier.feeUsd, tier.totalUsd)}</span>
            </div>
            {tier.status === 'available' ? (
              checkoutUrl ? (
                <a
                  className="m-cta"
                  href={checkoutUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t.buyTicketsArrow}
                </a>
              ) : (
                <button
                  type="button"
                  className="m-cta"
                  aria-haspopup="dialog"
                  aria-controls="ticket-dialog"
                  onClick={e => openTier(tier, e.currentTarget)}
                >
                  {t.buyTickets}
                </button>
              )
            ) : (
              <button
                type="button"
                className="m-cta is-disabled"
                disabled
              >
                {t.tierUpcoming}
              </button>
            )}
          </div>
        ))}
      </div>

      <dialog
        ref={dialog}
        id="ticket-dialog"
        className="tix-modal"
        aria-labelledby="ticket-dialog-title"
        onClose={() => {
          lastTrigger.current?.focus();
        }}
        onClick={e => {
          if (e.target !== e.currentTarget) return;
          const r = e.currentTarget.getBoundingClientRect();
          if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) {
            close();
          }
        }}
      >
        <div className="tix-modal-head">
          <small>{t.ticketDialogEyebrow}</small>
          <button
            type="button"
            className="tix-modal-close"
            aria-label={t.close}
            onClick={close}
          >
            {t.close} ×
          </button>
        </div>
        <h3 id="ticket-dialog-title">{selected.modalTitle[lang]}</h3>
        <div className="price-big">{selected.modalPrice[lang]}</div>
        <p>{selected.modalDescription[lang]}</p>
        <div className="tix-modal-actions">
          {checkoutUrl ? (
            <a
              className="m-cta"
              href={checkoutUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.ticketDialogExternalCta}
            </a>
          ) : (
            <button type="button" className="m-cta" onClick={openMailingList}>
              {t.ticketDialogNotifyCta}
            </button>
          )}
        </div>
        <div className="note">{t.ticketDialogNote}</div>
      </dialog>
    </>
  );
}
