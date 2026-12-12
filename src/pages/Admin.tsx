import { useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
  RotateCcw,
  Trash2,
  Upload,
} from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { useHighlightsData } from '../hooks/usePortfolioData';
import {
  isCloudinaryUploadConfigured,
  uploadPortfolioImage,
} from '../lib/cloudinary';
import { isFirebaseConfigured } from '../lib/firebase';
import {
  resetLocalHighlights,
  saveHighlights,
} from '../services/highlightService';
import type { HighlightCategory, HighlightItem } from '../types/portfolio';
import { MediaImage } from '../components/common/MediaImage';

const HIGHLIGHT_CATEGORIES: HighlightCategory[] = [
  'Hackathons',
  'Awards & Achievements',
  'Events & Conferences',
  'Startup Journey',
  'Project Milestones',
  'Certificates',
];

export default function Admin() {
  usePageMeta({
    title: 'Admin — Hero Background & Highlights Manager · Sham Patil',
    description:
      'Upload and manage Hero background highlight photographs and portfolio milestones.',
    noindex: true,
  });

  const { data: highlights, retry } = useHighlightsData();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<HighlightCategory>('Hackathons');
  const [organization, setOrganization] = useState('');
  const [shortDescription, setShortDescription] = useState('');
  const [fullStory, setFullStory] = useState('');
  const [cloudinaryIdInput, setCloudinaryIdInput] = useState('');
  const [directImageUrl, setDirectImageUrl] = useState('');
  const [showInHero, setShowInHero] = useState(true);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const heroActiveCount = highlights.filter((item) => item.heroBackground).length;

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] ?? null;
    setErrorMessage(null);
    setStatusMessage(null);

    if (!file) {
      setSelectedFile(null);
      setPreviewUrl(null);
      return;
    }

    if (!file.type.startsWith('image/')) {
      setErrorMessage('Please select a valid image file (JPEG, PNG, or WebP).');
      return;
    }

    setSelectedFile(file);
    const objectUrl = URL.createObjectURL(file);
    setPreviewUrl(objectUrl);
  };

  const resetForm = () => {
    setTitle('');
    setCategory('Hackathons');
    setOrganization('');
    setShortDescription('');
    setFullStory('');
    setCloudinaryIdInput('');
    setDirectImageUrl('');
    setShowInHero(true);
    setSelectedFile(null);
    setPreviewUrl(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleCreateHighlight = async (event: FormEvent) => {
    event.preventDefault();
    setErrorMessage(null);
    setStatusMessage(null);

    const trimmedTitle = title.trim();
    if (trimmedTitle.length < 3) {
      setErrorMessage('Please enter a highlight title (at least 3 characters).');
      return;
    }

    if (!selectedFile && !cloudinaryIdInput.trim() && !directImageUrl.trim()) {
      setErrorMessage(
        'Please upload an image file, enter a Cloudinary Public ID, or provide an image URL.'
      );
      return;
    }

    setSubmitting(true);
    try {
      let cloudinaryPublicId = cloudinaryIdInput.trim();
      let fallbackSrc = directImageUrl.trim();

      if (selectedFile) {
        const uploaded = await uploadPortfolioImage(selectedFile);
        cloudinaryPublicId = uploaded.cloudinaryPublicId || cloudinaryPublicId;
        fallbackSrc = uploaded.fallbackSrc;
      }

      const slugId = `custom-${Date.now()}`;
      const newHighlight: HighlightItem = {
        id: slugId,
        title: trimmedTitle,
        category,
        organization: organization.trim() || undefined,
        shortDescription:
          shortDescription.trim() ||
          `${trimmedTitle} — featured milestone in Sham Patil’s engineering journey.`,
        fullStory:
          fullStory.trim() ||
          shortDescription.trim() ||
          `${trimmedTitle} — uploaded via the portfolio admin studio.`,
        featuredOnHome: true,
        heroBackground: showInHero,
        actionLabel: 'View Story',
        internalRoute: '/highlights',
        media: {
          cloudinaryPublicId,
          fallbackSrc: fallbackSrc || undefined,
          alt: trimmedTitle,
          aspectRatio: '4:3',
          caption: trimmedTitle,
          isPlaceholder: false,
        },
      };

      const nextList = [newHighlight, ...highlights];
      const result = await saveHighlights(nextList);
      setStatusMessage(result.message);
      resetForm();
      await retry();
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Unable to save highlight image.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const persistUpdate = async (nextList: HighlightItem[], note?: string) => {
    setErrorMessage(null);
    setStatusMessage(null);
    try {
      const result = await saveHighlights(nextList);
      setStatusMessage(note || result.message);
      await retry();
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Unable to update highlights.'
      );
    }
  };

  const handleToggleHero = (id: string) => {
    const nextList = highlights.map((item) =>
      item.id === id ? { ...item, heroBackground: !item.heroBackground } : item
    );
    void persistUpdate(nextList, 'Updated Hero background slideshow selection.');
  };

  const handleMove = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= highlights.length) return;
    const nextList = [...highlights];
    const [moved] = nextList.splice(index, 1);
    nextList.splice(target, 0, moved);
    void persistUpdate(nextList, 'Reordered Hero slideshow sequence.');
  };

  const handleDelete = (id: string) => {
    const nextList = highlights.filter((item) => item.id !== id);
    if (nextList.length === 0) {
      setErrorMessage('Keep at least one highlight entry in the portfolio.');
      return;
    }
    void persistUpdate(nextList, 'Removed highlight entry.');
  };

  const handleResetDefaults = async () => {
    resetLocalHighlights();
    setErrorMessage(null);
    setStatusMessage('Restored default Hero background winner images and highlights.');
    await retry();
  };

  return (
    <div className="bg-[#FAFAFA] pb-24 pt-12 sm:pt-16">
      <div className="mx-auto max-w-[1200px] px-6">
        <header className="flex flex-col gap-5 border-b border-[#E4E4E7] pb-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-[#71717A] uppercase">
              Portfolio Admin
            </p>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0A0A0A] sm:text-4xl">
              Hero Background &amp; Highlights Manager
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#52525B] sm:text-base">
              Upload new winner photographs or event imagery, control which
              highlights appear in the clickable Hero background slideshow, and
              manage display order.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/"
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-[#D4D4D8] bg-white px-4 py-2 text-xs font-semibold text-[#0A0A0A] transition-colors hover:border-[#0A0A0A]"
            >
              <span>Preview Home Hero</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={handleResetDefaults}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-[#D4D4D8] bg-white px-4 py-2 text-xs font-semibold text-[#52525B] transition-colors hover:border-[#0A0A0A] hover:text-[#0A0A0A]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset Defaults</span>
            </button>
          </div>
        </header>

        {/* Storage Integration Summary */}
        <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#71717A]">
          <span>
            Active Hero Background Slides:{' '}
            <strong className="font-mono text-[#0A0A0A] tabular-nums">
              {heroActiveCount}
            </strong>
          </span>
          <span aria-hidden="true">·</span>
          <span>
            Image Upload:{' '}
            <strong className="text-[#0A0A0A]">
              {isCloudinaryUploadConfigured
                ? 'Cloudinary Unsigned Preset Connected'
                : 'Local Browser Optimizer (add VITE_CLOUDINARY_UPLOAD_PRESET for cloud hosting)'}
            </strong>
          </span>
          <span aria-hidden="true">·</span>
          <span>
            Database:{' '}
            <strong className="text-[#0A0A0A]">
              {isFirebaseConfigured
                ? 'Firebase Realtime Database Connected'
                : 'Local Browser Sync (add VITE_FIREBASE_* for global sync)'}
            </strong>
          </span>
        </div>

        {errorMessage && (
          <div
            role="alert"
            className="mt-6 flex items-start gap-2.5 rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-4 py-3 text-sm text-[#991B1B]"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {statusMessage && (
          <div
            role="status"
            className="mt-6 flex items-start gap-2.5 rounded-xl border border-[#E4E4E7] bg-white px-4 py-3 text-sm text-[#0A0A0A]"
          >
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{statusMessage}</span>
          </div>
        )}

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          {/* Left: Upload Form */}
          <section className="lg:col-span-5">
            <form
              onSubmit={handleCreateHighlight}
              className="rounded-2xl border border-[#E4E4E7] bg-white p-6 sm:p-8"
            >
              <h2 className="text-base font-bold tracking-tight text-[#0A0A0A]">
                Upload New Hero Background / Highlight
              </h2>
              <p className="mt-1 text-xs text-[#71717A]">
                Images uploaded here immediately join the clickable Hero
                slideshow and the Highlights gallery.
              </p>

              {/* Image Dropzone / Picker */}
              <div className="mt-5">
                <label
                  htmlFor="admin-image-file"
                  className="block text-xs font-semibold tracking-[0.08em] text-[#0A0A0A] uppercase"
                >
                  Photograph File
                </label>

                <div className="mt-2">
                  <input
                    ref={fileInputRef}
                    id="admin-image-file"
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="sr-only"
                  />
                  <label
                    htmlFor="admin-image-file"
                    className="flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-[#D4D4D8] bg-[#FAFAFA] px-4 py-6 text-center transition-colors hover:border-[#0A0A0A] hover:bg-[#F4F4F5]"
                  >
                    {previewUrl ? (
                      <div className="w-full space-y-3">
                        <img
                          src={previewUrl}
                          alt="Selected upload preview"
                          className="mx-auto max-h-48 rounded-lg object-contain grayscale"
                        />
                        <p className="text-xs font-medium text-[#0A0A0A]">
                          {selectedFile?.name} · Click to replace
                        </p>
                      </div>
                    ) : (
                      <>
                        <Upload className="h-5 w-5 text-[#0A0A0A]" />
                        <p className="mt-2 text-sm font-semibold text-[#0A0A0A]">
                          Choose an image to upload
                        </p>
                        <p className="mt-1 text-xs text-[#71717A]">
                          JPEG, PNG, or WebP · Automatically optimized for web
                        </p>
                      </>
                    )}
                  </label>
                </div>
              </div>

              {/* Optional Cloudinary ID or Image Path */}
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="admin-cloudinary-id"
                    className="block text-[11px] font-semibold tracking-[0.06em] text-[#52525B] uppercase"
                  >
                    Or Cloudinary Public ID
                  </label>
                  <input
                    id="admin-cloudinary-id"
                    type="text"
                    value={cloudinaryIdInput}
                    onChange={(e) => setCloudinaryIdInput(e.target.value)}
                    placeholder="portfolio/winner-photo"
                    className="mt-1.5 w-full rounded-xl border border-[#E4E4E7] bg-[#FAFAFA] px-3.5 py-2.5 text-xs text-[#0A0A0A] placeholder:text-[#A1A1AA] focus:border-[#0A0A0A] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="admin-direct-url"
                    className="block text-[11px] font-semibold tracking-[0.06em] text-[#52525B] uppercase"
                  >
                    Or Image URL / Path
                  </label>
                  <input
                    id="admin-direct-url"
                    type="text"
                    value={directImageUrl}
                    onChange={(e) => setDirectImageUrl(e.target.value)}
                    placeholder="/iitnagpurwinner.jpeg"
                    className="mt-1.5 w-full rounded-xl border border-[#E4E4E7] bg-[#FAFAFA] px-3.5 py-2.5 text-xs text-[#0A0A0A] placeholder:text-[#A1A1AA] focus:border-[#0A0A0A] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="admin-title"
                  className="block text-xs font-semibold tracking-[0.08em] text-[#0A0A0A] uppercase"
                >
                  Highlight Title
                </label>
                <input
                  id="admin-title"
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Smart India Hackathon — Winner"
                  className="mt-1.5 w-full rounded-xl border border-[#E4E4E7] bg-[#FAFAFA] px-4 py-2.5 text-sm text-[#0A0A0A] placeholder:text-[#A1A1AA] focus:border-[#0A0A0A] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="admin-category"
                    className="block text-xs font-semibold tracking-[0.08em] text-[#0A0A0A] uppercase"
                  >
                    Category
                  </label>
                  <select
                    id="admin-category"
                    value={category}
                    onChange={(e) =>
                      setCategory(e.target.value as HighlightCategory)
                    }
                    className="mt-1.5 w-full rounded-xl border border-[#E4E4E7] bg-[#FAFAFA] px-3.5 py-2.5 text-sm text-[#0A0A0A] focus:border-[#0A0A0A] focus:bg-white focus:outline-none"
                  >
                    {HIGHLIGHT_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="admin-org"
                    className="block text-xs font-semibold tracking-[0.08em] text-[#0A0A0A] uppercase"
                  >
                    Organization / Venue
                  </label>
                  <input
                    id="admin-org"
                    type="text"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="e.g., IIIT Nagpur"
                    className="mt-1.5 w-full rounded-xl border border-[#E4E4E7] bg-[#FAFAFA] px-3.5 py-2.5 text-sm text-[#0A0A0A] placeholder:text-[#A1A1AA] focus:border-[#0A0A0A] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="admin-desc"
                  className="block text-xs font-semibold tracking-[0.08em] text-[#0A0A0A] uppercase"
                >
                  Short Description
                </label>
                <textarea
                  id="admin-desc"
                  rows={2}
                  value={shortDescription}
                  onChange={(e) => setShortDescription(e.target.value)}
                  placeholder="Brief achievement summary shown on the Highlights page..."
                  className="mt-1.5 w-full rounded-xl border border-[#E4E4E7] bg-[#FAFAFA] px-4 py-2.5 text-sm text-[#0A0A0A] placeholder:text-[#A1A1AA] focus:border-[#0A0A0A] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="mt-4">
                <label
                  htmlFor="admin-story"
                  className="block text-xs font-semibold tracking-[0.08em] text-[#0A0A0A] uppercase"
                >
                  Full Story (Optional)
                </label>
                <textarea
                  id="admin-story"
                  rows={3}
                  value={fullStory}
                  onChange={(e) => setFullStory(e.target.value)}
                  placeholder="Detailed story displayed when a visitor clicks this Hero background image..."
                  className="mt-1.5 w-full rounded-xl border border-[#E4E4E7] bg-[#FAFAFA] px-4 py-2.5 text-sm text-[#0A0A0A] placeholder:text-[#A1A1AA] focus:border-[#0A0A0A] focus:bg-white focus:outline-none"
                />
              </div>

              <label className="mt-5 flex cursor-pointer items-center gap-3 text-sm text-[#0A0A0A]">
                <input
                  type="checkbox"
                  checked={showInHero}
                  onChange={(e) => setShowInHero(e.target.checked)}
                  className="h-4 w-4 rounded border-[#D4D4D8] accent-[#0A0A0A]"
                />
                <span className="font-medium">
                  Show in Hero background slideshow immediately
                </span>
              </label>

              <button
                type="submit"
                disabled={submitting}
                className="mt-6 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#0A0A0A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#27272A] disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Uploading &amp; Saving...</span>
                  </>
                ) : (
                  <>
                    <Upload className="h-4 w-4" />
                    <span>Add to Hero &amp; Highlights</span>
                  </>
                )}
              </button>
            </form>
          </section>

          {/* Right: Existing Hero Background Slides & Highlights List */}
          <section className="lg:col-span-7">
            <div className="flex items-baseline justify-between border-b border-[#0A0A0A] pb-3">
              <h2 className="text-base font-bold tracking-tight text-[#0A0A0A]">
                Manage Hero Slideshow &amp; Highlights
              </h2>
              <span className="font-mono text-xs text-[#71717A] tabular-nums">
                {highlights.length} total
              </span>
            </div>

            <div className="mt-6 space-y-4">
              {highlights.map((item, idx) => (
                <article
                  key={item.id}
                  className={`flex flex-col gap-4 rounded-2xl border p-4 transition-colors sm:flex-row sm:items-center ${
                    item.heroBackground
                      ? 'border-[#0A0A0A]/30 bg-white'
                      : 'border-[#E4E4E7] bg-white/70'
                  }`}
                >
                  <div className="h-24 w-full shrink-0 overflow-hidden rounded-xl border border-[#E4E4E7] bg-[#FAFAFA] sm:w-28">
                    <MediaImage
                      media={item.media}
                      className="h-full w-full"
                      imgClassName="grayscale"
                      transform={{ width: 400, crop: 'limit' }}
                      smartOrientation
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#71717A]">
                      <span className="font-semibold text-[#0A0A0A]">
                        {item.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {item.heroBackground
                          ? 'Active in Hero Slideshow'
                          : 'Highlights Page Only'}
                      </span>
                    </div>

                    <h3 className="mt-1 truncate text-sm font-bold text-[#0A0A0A]">
                      {item.title}
                    </h3>
                    {item.organization && (
                      <p className="mt-0.5 truncate text-xs text-[#71717A]">
                        {item.organization}
                      </p>
                    )}

                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleToggleHero(item.id)}
                        className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border px-3 py-1 text-xs font-semibold transition-colors ${
                          item.heroBackground
                            ? 'border-[#0A0A0A] bg-[#0A0A0A] text-white'
                            : 'border-[#D4D4D8] bg-white text-[#0A0A0A] hover:border-[#0A0A0A]'
                        }`}
                      >
                        {item.heroBackground ? (
                          <>
                            <Eye className="h-3.5 w-3.5" />
                            <span>In Hero</span>
                          </>
                        ) : (
                          <>
                            <EyeOff className="h-3.5 w-3.5" />
                            <span>Show in Hero</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => handleMove(idx, -1)}
                        disabled={idx === 0}
                        aria-label={`Move ${item.title} up`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E4E4E7] bg-white text-[#0A0A0A] transition-colors hover:border-[#0A0A0A] disabled:opacity-35"
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleMove(idx, 1)}
                        disabled={idx === highlights.length - 1}
                        aria-label={`Move ${item.title} down`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E4E4E7] bg-white text-[#0A0A0A] transition-colors hover:border-[#0A0A0A] disabled:opacity-35"
                      >
                        <ArrowDown className="h-3.5 w-3.5" />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDelete(item.id)}
                        aria-label={`Remove ${item.title}`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E4E4E7] bg-white text-[#71717A] transition-colors hover:border-[#DC2626] hover:text-[#DC2626]"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
