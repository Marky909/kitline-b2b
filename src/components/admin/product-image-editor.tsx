'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ImagePlus, Link2, Trash2, Upload, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export function ProductImageEditor({
  productId,
  productTitle,
  currentImageUrl,
}: {
  productId: string;
  productTitle: string;
  currentImageUrl: string | null;
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<'upload' | 'url'>('upload');
  const [urlInput, setUrlInput] = useState(currentImageUrl ?? '');
  const [file, setFile] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleFileUpload(e: React.FormEvent) {
    e.preventDefault();
    if (!file) {
      setError('Pick a JPG, PNG, or WEBP image first.');
      return;
    }

    setBusy(true);
    setError(null);
    try {
      const formData = new FormData();
      formData.append('file', file);

      const res = await fetch(`/api/admin/products/${productId}/image`, {
        method: 'POST',
        body: formData,
      });
      const body = (await res.json()) as { ok: boolean; error?: { message: string } };
      if (!res.ok || !body.ok) {
        setError(body.error?.message ?? 'Upload failed.');
        return;
      }
      setOpen(false);
      setFile(null);
      router.refresh();
    } catch {
      setError('Network error while uploading image.');
    } finally {
      setBusy(false);
    }
  }

  async function handleSaveUrl(nextUrl: string) {
    setBusy(true);
    setError(null);
    try {
      const res = await fetch(`/api/admin/products/${productId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imageUrl: nextUrl.trim() }),
      });
      const body = (await res.json()) as { ok: boolean; error?: { message: string } };
      if (!res.ok || !body.ok) {
        setError(body.error?.message ?? 'Failed to update image URL.');
        return;
      }
      setOpen(false);
      router.refresh();
    } catch {
      setError('Network error updating image URL.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setUrlInput(currentImageUrl ?? '');
          setError(null);
          setOpen(true);
        }}
        className="inline-flex items-center gap-1 border-2 border-foreground px-2 py-1 font-display font-bold text-[10px] uppercase tracking-[0.1em] bg-background hover:bg-accent transition-colors whitespace-nowrap"
      >
        <ImagePlus className="w-3 h-3" />
        Edit Photo
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-foreground/60"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />

          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Change photo for ${productTitle}`}
            className="relative z-10 w-full max-w-md max-h-[90vh] overflow-y-auto border-2 border-foreground bg-background"
          >
            <div className="bg-foreground text-background px-4 py-3 flex items-center justify-between gap-2">
              <span className="font-display font-bold text-xs uppercase tracking-[0.14em] truncate">
                Change Photo — {productTitle}
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close photo editor"
                className="p-1 border border-background hover:bg-accent hover:text-accent-foreground"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-2 border-b-2 border-foreground">
              <button
                type="button"
                onClick={() => {
                  setTab('upload');
                  setError(null);
                }}
                className={`py-2.5 font-display font-bold text-xs uppercase tracking-[0.12em] flex items-center justify-center gap-1.5 ${
                  tab === 'upload' ? 'bg-accent text-accent-foreground' : 'bg-muted'
                }`}
              >
                <Upload className="w-3.5 h-3.5" />
                Upload File
              </button>
              <button
                type="button"
                onClick={() => {
                  setTab('url');
                  setError(null);
                }}
                className={`py-2.5 border-l-2 border-foreground font-display font-bold text-xs uppercase tracking-[0.12em] flex items-center justify-center gap-1.5 ${
                  tab === 'url' ? 'bg-accent text-accent-foreground' : 'bg-muted'
                }`}
              >
                <Link2 className="w-3.5 h-3.5" />
                Paste Link
              </button>
            </div>

            <div className="p-5 space-y-4">
              {tab === 'upload' ? (
                <form onSubmit={handleFileUpload} className="space-y-4">
                  <div className="border-2 border-dashed border-foreground bg-muted p-4 text-center space-y-2">
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={(e) => setFile(e.target.files?.[0] ?? null)}
                      className="w-full text-xs font-mono"
                    />
                    <p className="text-[10px] text-muted-foreground">
                      JPG, PNG, or WEBP · Max 5 MB · Saved permanently to Supabase Storage
                    </p>
                  </div>
                  <Button type="submit" variant="primary" size="md" className="w-full" disabled={busy}>
                    {busy ? 'Uploading...' : 'Upload & Save Photo'}
                  </Button>
                </form>
              ) : (
                <div className="space-y-3">
                  <div>
                    <label className="block font-display text-xs uppercase tracking-[0.12em] mb-1">
                      Direct Image URL (HTTPS)
                    </label>
                    <Input
                      type="url"
                      value={urlInput}
                      onChange={(e) => setUrlInput(e.target.value)}
                      placeholder="https://example.com/jersey.jpg"
                    />
                  </div>
                  <Button
                    type="button"
                    variant="primary"
                    size="md"
                    className="w-full"
                    disabled={busy}
                    onClick={() => handleSaveUrl(urlInput)}
                  >
                    {busy ? 'Saving...' : 'Save Image Link'}
                  </Button>
                </div>
              )}

              {error && (
                <p className="border-2 border-foreground bg-danger text-white p-2.5 text-xs font-bold">
                  {error}
                </p>
              )}

              {currentImageUrl && (
                <div className="pt-2 border-t-2 border-foreground/15 flex justify-end">
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => handleSaveUrl('')}
                    className="inline-flex items-center gap-1 text-[11px] uppercase font-bold text-danger hover:underline"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Reset to Poster
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
