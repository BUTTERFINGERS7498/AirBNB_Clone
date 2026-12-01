"use client";

import { useState } from "react";
import { createPortal } from "react-dom";
import { useToast } from "./ToastProvider";
import { useWishlists } from "./WishlistState";

type WishlistButtonProps = {
  listingId: number;
  hint?: string;
  className?: string;
  variant?: "icon" | "label";
};

export default function WishlistButton({ listingId, hint = "", className = "", variant = "icon" }: WishlistButtonProps) {
  const { toast } = useToast();
  const wishlists = useWishlists();
  const saved = wishlists.saved(listingId);
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        className={`${variant === "label" ? "tour-save" : "wishlist-btn"} ${saved ? "saved" : ""} ${className}`}
        aria-label={saved ? "Saved" : "Save"}
        aria-pressed={saved}
        onClick={(event) => {
          event.preventDefault();
          event.stopPropagation();
          setOpen(true);
        }}
      >
        <svg viewBox="0 0 32 32" width={variant === "label" ? 16 : 24} height={variant === "label" ? 16 : 24} aria-hidden="true">
          <path
            d="M16 28c-0.5 0-1-0.2-1.4-0.5C9.3 23.1 4 18.2 4 12.8 4 9.2 6.9 6.5 10.4 6.5c1.9 0 3.6 0.8 4.8 2.2C16.4 7.3 18.1 6.5 20 6.5 23.5 6.5 26.4 9.2 26.4 12.8c0 5.4-5.3 10.3-10.6 14.7-0.4 0.3-0.9 0.5-1.4 0.5z"
            fill={saved ? "#FF385C" : variant === "label" ? "none" : "rgba(0,0,0,0.5)"}
            stroke={variant === "label" ? (saved ? "#FF385C" : "#222") : "#fff"}
            strokeWidth="2"
          />
        </svg>
        {variant === "label" ? "Save" : null}
      </button>
      {open
        ? createPortal(
            <SaveDialog
              listingId={listingId}
              hint={hint}
              onClose={() => setOpen(false)}
              onToast={(message) => toast(message, "success")}
              onError={(message) => toast(message, "error")}
            />,
            document.body,
          )
        : null}
    </>
  );
}

function SaveDialog({
  listingId,
  hint,
  onClose,
  onToast,
  onError,
}: {
  listingId: number;
  hint: string;
  onClose: () => void;
  onToast: (message: string) => void;
  onError: (message: string) => void;
}) {
  const wishlists = useWishlists();
  const [creating, setCreating] = useState(wishlists.lists.length === 0);
  const [name, setName] = useState(hint);
  const [pending, setPending] = useState(false);

  async function toggle(wishlistId: number, wishlistName: string, on: boolean) {
    if (pending) return;
    setPending(true);
    try {
      await wishlists.toggle(wishlistId, listingId, on);
      onToast(on ? `Saved to ${wishlistName}` : `Removed from ${wishlistName}`);
    } catch (err) {
      onError(err instanceof Error ? err.message : "Could not update the wishlist");
    } finally {
      setPending(false);
    }
  }

  async function create(event: React.FormEvent) {
    event.preventDefault();
    const trimmed = name.trim();
    if (!trimmed || pending) return;
    setPending(true);
    try {
      const created = await wishlists.create(trimmed, listingId);
      onToast(`Saved to ${created.name}`);
      onClose();
    } catch (err) {
      onError(err instanceof Error ? err.message : "Could not create the wishlist");
      setPending(false);
    }
  }

  return (
    <div
      className="save-layer"
      role="presentation"
      onMouseDown={(event) => {
        event.preventDefault();
        event.stopPropagation();
        onClose();
      }}
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
      }}
    >
      <div
        className="save-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="save-title"
        onMouseDown={(event) => event.stopPropagation()}
        onClick={(event) => event.stopPropagation()}
      >
        <header>
          {creating && wishlists.lists.length > 0 ? (
            <button type="button" className="save-back" onClick={() => setCreating(false)} aria-label="Back">
              ‹
            </button>
          ) : (
            <span />
          )}
          <h2 id="save-title">{creating ? "Create wishlist" : "Save to wishlist"}</h2>
          <button type="button" className="save-close" aria-label="Close" onClick={onClose}>
            ×
          </button>
        </header>
        {creating ? (
          <form onSubmit={create}>
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              maxLength={50}
              placeholder="Name"
              aria-label="Name"
              autoFocus
            />
            <button type="submit" className="review-submit" disabled={!name.trim() || pending}>
              Create
            </button>
          </form>
        ) : (
          <div className="save-list">
            {wishlists.lists.map((list) => {
              const on = list.listing_ids.includes(listingId);
              return (
                <button
                  key={list.id}
                  type="button"
                  className="save-row"
                  onClick={() => toggle(list.id, list.name, !on)}
                >
                  {list.cover_url ? (
                    <img src={list.cover_url} alt="" width={64} height={64} />
                  ) : (
                    <span className="save-cover" />
                  )}
                  <span>{list.name}</span>
                  <span className={`save-check ${on ? "on" : ""}`} aria-hidden="true" />
                </button>
              );
            })}
            <button type="button" className="save-row" onClick={() => setCreating(true)}>
              <span className="save-plus" aria-hidden="true">
                +
              </span>
              <span>Create new wishlist</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
