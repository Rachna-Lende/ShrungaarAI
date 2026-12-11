'use client';
import Link from 'next/link';
import { useStudioStore, type SavedLook } from '@/lib/studio-store';
import ShrungaarModel from '@/components/model/ShrungaarModel';

export default function LookbookPage() {
  const { savedLooks, deleteLook, loadLook } = useStudioStore();

  if (savedLooks.length === 0) {
    return (
      <div className="lookbook-empty-page">
        <div className="lookbook-empty-inner">
          <div className="lookbook-empty-icon">◇</div>
          <h1 className="lookbook-empty-title">Your Lookbook is Empty</h1>
          <p className="lookbook-empty-sub">
            Head to the Studio, design a look you love, and save it here.
            Your Lookbook lives in your browser — private and always available.
          </p>
          <Link href="/studio" className="btn-gold">Open the Studio</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="lookbook-page">
      <div className="lookbook-header">
        <h1 className="lookbook-title">My Lookbook</h1>
        <p className="lookbook-sub">{savedLooks.length} saved look{savedLooks.length !== 1 ? 's' : ''}</p>
        <Link href="/studio" className="btn-gold lookbook-add-btn">+ New Look</Link>
      </div>

      <div className="lookbook-grid">
        {savedLooks.map(look => (
          <LookCard
            key={look.id}
            look={look}
            onDelete={() => deleteLook(look.id)}
            onLoad={() => loadLook(look)}
          />
        ))}
      </div>
    </div>
  );
}

function LookCard({
  look,
  onDelete,
  onLoad,
}: {
  look: SavedLook;
  onDelete: () => void;
  onLoad: () => void;
}) {
  const date = new Date(look.createdAt).toLocaleDateString('en-IN', {
    day: 'numeric', month: 'short', year: 'numeric',
  });

  return (
    <div className="look-card">
      <div className="look-card-preview">
        <ShrungaarModel
          model={look.model}
          garment={look.garment}
          jewellery={look.jewellery}
          scale={0.55}
        />
      </div>
      <div className="look-card-info">
        <h3 className="look-card-name">{look.name}</h3>
        {look.occasion && (
          <span className="look-card-occasion">{look.occasion}</span>
        )}
        <p className="look-card-date">{date}</p>
        <div className="look-card-actions">
          <Link href="/studio" className="btn-outline look-card-btn" onClick={onLoad}>
            Edit in Studio
          </Link>
          <button
            className="btn-ghost look-card-delete"
            onClick={() => {
              if (window.confirm(`Delete "${look.name}"?`)) onDelete();
            }}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
