import React, { useEffect, useRef, useState } from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  type Timestamp,
} from 'firebase/firestore';
import {
  ImagePlus,
  LogOut,
  MessageSquare,
  Send,
  Trash2,
  User as UserIcon,
  X,
} from 'lucide-react';
import {
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
} from '../firebase';

interface CommentItem {
  id: string;
  authorUid: string;
  authorName: string;
  authorPhotoUrl?: string;
  message: string;
  isGuest: boolean;
  createdAt: Timestamp | null;
}

type PostMode = 'guest' | 'google';

const ADMIN_EMAILS = [
  'schyyse@gmail.com',
  'niardy.aditya.rachman.09@gmail.com',
];
const MAX_MESSAGE_LEN = 1000;
const MAX_NAME_LEN = 100;
const MAX_GOOGLE_PHOTO_LEN = 600;
const MAX_GUEST_AVATAR_LEN = 20000;
const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;

function formatRelativeTime(ts: Timestamp | null): string {
  if (!ts) return 'Baru saja';
  const date = ts.toDate();
  const diffMs = Date.now() - date.getTime();
  const diffSec = Math.max(0, Math.floor(diffMs / 1000));
  if (diffSec < 60) return 'Baru saja';
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin} menit lalu`;
  const diffHour = Math.floor(diffMin / 60);
  if (diffHour < 24) return `${diffHour} jam lalu`;
  const diffDay = Math.floor(diffHour / 24);
  if (diffDay < 7) return `${diffDay} hari lalu`;
  return date.toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

async function resizeAvatarFile(file: File): Promise<string> {
  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('Gagal membaca file gambar.'));
      el.src = objectUrl;
    });

    const size = 96;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Browser tidak mendukung pemrosesan gambar.');
    }

    const minDim = Math.min(img.width, img.height);
    const sx = (img.width - minDim) / 2;
    const sy = (img.height - minDim) / 2;
    ctx.drawImage(img, sx, sy, minDim, minDim, 0, 0, size, size);

    for (const quality of [0.78, 0.6, 0.45]) {
      const dataUrl = canvas.toDataURL('image/jpeg', quality);
      if (dataUrl.length <= MAX_GUEST_AVATAR_LEN) {
        return dataUrl;
      }
    }
    throw new Error('Ukuran gambar terlalu besar setelah dikompres. Pilih foto lain.');
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

const GoogleLogoIcon: React.FC = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
    <path
      fill="#4285F4"
      d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
    />
    <path
      fill="#34A853"
      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
    />
    <path
      fill="#FBBC05"
      d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
    />
    <path
      fill="#EA4335"
      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
    />
  </svg>
);

const AvatarBadge: React.FC<{ name: string; photoUrl?: string }> = ({
  name,
  photoUrl,
}) => {
  const [broken, setBroken] = useState(false);
  const initial = (name.trim()[0] || 'G').toUpperCase();

  if (photoUrl && !broken) {
    return (
      <img
        src={photoUrl}
        alt={name}
        referrerPolicy="no-referrer"
        onError={() => setBroken(true)}
        className="w-10 h-10 rounded-full object-cover border-2 border-gray-950 dark:border-[#3d444d] shrink-0 bg-gray-200"
      />
    );
  }

  return (
    <div className="w-10 h-10 rounded-full bg-[#0038FF] text-white font-oswald text-base font-bold flex items-center justify-center border-2 border-gray-950 shrink-0">
      {initial}
    </div>
  );
};

export const CommentsWall: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [mode, setMode] = useState<PostMode>('guest');
  const [comments, setComments] = useState<CommentItem[]>([]);
  const [loadingComments, setLoadingComments] = useState(true);

  const [guestName, setGuestName] = useState('');
  const [guestAvatarDataUrl, setGuestAvatarDataUrl] = useState('');
  const [guestAvatarName, setGuestAvatarName] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [signingIn, setSigningIn] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{
    text: string;
    tone: 'ok' | 'error';
  } | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        setMode('google');
      }
      setAuthReady(true);
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    if (!authReady) return;
    const q = query(
      collection(db, 'comments'),
      orderBy('createdAt', 'desc'),
      limit(50)
    );
    const unsub = onSnapshot(
      q,
      (snap) => {
        const list: CommentItem[] = snap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            authorUid: String(data.authorUid ?? ''),
            authorName: String(data.authorName ?? 'Pengunjung'),
            authorPhotoUrl:
              typeof data.authorPhotoUrl === 'string' ? data.authorPhotoUrl : '',
            message: String(data.message ?? ''),
            isGuest: Boolean(data.isGuest ?? false),
            createdAt: (data.createdAt as Timestamp | null) ?? null,
          };
        });
        setComments(list);
        setLoadingComments(false);
      },
      (error) => {
        setLoadingComments(false);
        setFeedback({
          text: 'Gagal memuat komentar. Silakan muat ulang halaman.',
          tone: 'error',
        });
        try {
          handleFirestoreError(error, OperationType.LIST, 'comments');
        } catch {
          // Structured error logged by handleFirestoreError
        }
      }
    );
    return () => unsub();
  }, [authReady]);

  const handleGoogleSignIn = async () => {
    setSigningIn(true);
    setFeedback(null);
    try {
      await signInWithPopup(auth, googleProvider);
      setMode('google');
    } catch (err) {
      const msg = err instanceof Error ? err.message : '';
      if (!msg.includes('popup-closed-by-user')) {
        setFeedback({
          text: 'Login Google gagal atau dibatalkan. Silakan coba lagi.',
          tone: 'error',
        });
      }
    } finally {
      setSigningIn(false);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      setMode('guest');
      setFeedback(null);
    } catch {
      setFeedback({
        text: 'Gagal keluar dari akun Google.',
        tone: 'error',
      });
    }
  };

  const handlePickGuestAvatar = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setFeedback({ text: 'File harus berupa gambar (JPG/PNG/WebP).', tone: 'error' });
      e.target.value = '';
      return;
    }
    if (file.size > MAX_UPLOAD_BYTES) {
      setFeedback({ text: 'Ukuran file maksimal 5 MB.', tone: 'error' });
      e.target.value = '';
      return;
    }

    try {
      const resized = await resizeAvatarFile(file);
      setGuestAvatarDataUrl(resized);
      setGuestAvatarName(file.name);
      setFeedback(null);
    } catch (err) {
      setFeedback({
        text: err instanceof Error ? err.message : 'Gagal memproses foto profil.',
        tone: 'error',
      });
      e.target.value = '';
    }
  };

  const clearGuestAvatar = () => {
    setGuestAvatarDataUrl('');
    setGuestAvatarName('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    const trimmedMsg = message.trim().slice(0, MAX_MESSAGE_LEN);
    if (!trimmedMsg) {
      setFeedback({
        text: 'Tulis komentar kamu terlebih dahulu.',
        tone: 'error',
      });
      return;
    }

    if (mode === 'google') {
      if (!user) {
        await handleGoogleSignIn();
        return;
      }

      const authorName = (
        user.displayName ||
        user.email?.split('@')[0] ||
        'Pengguna Google'
      )
        .trim()
        .slice(0, MAX_NAME_LEN);
      const rawPhoto = (user.photoURL || '').trim();
      const authorPhotoUrl =
        rawPhoto.startsWith('https://') && rawPhoto.length <= MAX_GOOGLE_PHOTO_LEN
          ? rawPhoto
          : '';

      setSubmitting(true);
      try {
        await addDoc(collection(db, 'comments'), {
          authorUid: user.uid,
          authorName,
          authorPhotoUrl,
          message: trimmedMsg,
          isGuest: false,
          createdAt: serverTimestamp(),
        });
        setMessage('');
        setFeedback({
          text: '✓ Komentar kamu berhasil dikirim dan muncul di website!',
          tone: 'ok',
        });
      } catch (error) {
        setFeedback({
          text: 'Gagal mengirim komentar dengan Google. Silakan coba lagi.',
          tone: 'error',
        });
        try {
          handleFirestoreError(error, OperationType.CREATE, 'comments');
        } catch {
          // Structured error logged by handleFirestoreError
        }
      } finally {
        setSubmitting(false);
      }
      return;
    }

    // Guest mode (tanpa login)
    const trimmedName = guestName.trim().slice(0, MAX_NAME_LEN);
    if (!trimmedName) {
      setFeedback({
        text: 'Masukkan nama kamu terlebih dahulu.',
        tone: 'error',
      });
      return;
    }

    setSubmitting(true);
    try {
      await addDoc(collection(db, 'comments'), {
        authorUid: 'guest',
        authorName: trimmedName,
        authorPhotoUrl: guestAvatarDataUrl,
        message: trimmedMsg,
        isGuest: true,
        createdAt: serverTimestamp(),
      });
      setMessage('');
      setGuestName('');
      clearGuestAvatar();
      setFeedback({
        text: '✓ Komentar kamu berhasil dikirim dan muncul di website!',
        tone: 'ok',
      });
    } catch (error) {
      setFeedback({
        text: 'Gagal mengirim komentar. Periksa koneksi lalu coba lagi.',
        tone: 'error',
      });
      try {
        handleFirestoreError(error, OperationType.CREATE, 'comments');
      } catch {
        // Structured error logged by handleFirestoreError
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (commentId: string) => {
    if (!user) return;
    setDeletingId(commentId);
    try {
      await deleteDoc(doc(db, 'comments', commentId));
    } catch (error) {
      setFeedback({
        text: 'Tidak memiliki izin untuk menghapus komentar ini.',
        tone: 'error',
      });
      try {
        handleFirestoreError(error, OperationType.DELETE, `comments/${commentId}`);
      } catch {
        // Structured error logged by handleFirestoreError
      }
    } finally {
      setDeletingId(null);
    }
  };

  const isAdmin =
    Boolean(user?.emailVerified) && ADMIN_EMAILS.includes(user?.email || '');

  return (
    <div className="ax-card flex flex-col justify-between h-full">
      <div>
        {/* HEADER */}
        <div className="flex items-center justify-between gap-3 border-b-2 border-gray-950 dark:border-[#3d444d] pb-4 mb-5">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 bg-[#0038FF] text-white border-2 border-gray-950 rounded-lg flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <MessageSquare className="w-4 h-4" />
            </span>
            <h3 className="font-oswald text-2xl sm:text-[26px] font-bold uppercase text-gray-950 dark:text-[#e6edf3]">
              Komentar{' '}
              <span className="text-[#FF4D8D] font-mono text-lg">
                ({comments.length})
              </span>
            </h3>
          </div>
          <span className="font-mono text-[9.5px] font-black uppercase bg-[#A7F3D0] text-gray-950 border border-gray-950 px-2.5 py-0.5 rounded-full">
            LIVE WALL
          </span>
        </div>

        {/* MODE SWITCHER: LANGSUNG (TAMU) VS AKUN GOOGLE */}
        <div className="grid grid-cols-2 gap-2 mb-4">
          <button
            type="button"
            onClick={() => {
              setMode('guest');
              setFeedback(null);
            }}
            className={`px-3 py-2 rounded-xl border-2 border-gray-950 dark:border-[#3d444d] font-mono text-[11px] font-black uppercase transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              mode === 'guest'
                ? 'bg-[#FACC15] text-gray-950 shadow-[3px_3px_0px_0px_#0a0a0a]'
                : 'bg-[#F4F2EB] dark:bg-[#1c232c] text-gray-700 dark:text-[#c9d1d9] hover:bg-white dark:hover:bg-[#21262d]'
            }`}
          >
            <UserIcon className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">Langsung (Tamu)</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setMode('google');
              setFeedback(null);
            }}
            className={`px-3 py-2 rounded-xl border-2 border-gray-950 dark:border-[#3d444d] font-mono text-[11px] font-black uppercase transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              mode === 'google'
                ? 'bg-[#A7F3D0] text-gray-950 shadow-[3px_3px_0px_0px_#0a0a0a]'
                : 'bg-[#F4F2EB] dark:bg-[#1c232c] text-gray-700 dark:text-[#c9d1d9] hover:bg-white dark:hover:bg-[#21262d]'
            }`}
          >
            <GoogleLogoIcon />
            <span className="truncate">Akun Google</span>
          </button>
        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'google' ? (
            <div>
              <label className="block font-mono text-[11px] font-extrabold uppercase tracking-[0.08em] mb-2 text-gray-950 dark:text-[#e6edf3]">
                Akun Google (Nama &amp; Foto Profil Otomatis)
              </label>
              {user ? (
                <div className="bg-[#F4F2EB] dark:bg-[#1c232c] border-2 border-gray-950 dark:border-[#3d444d] rounded-xl p-3 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <AvatarBadge
                      name={user.displayName || 'Google User'}
                      photoUrl={user.photoURL || undefined}
                    />
                    <div className="min-w-0">
                      <p className="font-mono text-xs font-black text-gray-950 dark:text-[#e6edf3] truncate">
                        {user.displayName || 'Pengguna Google'}
                      </p>
                      <p className="font-mono text-[10px] font-bold text-emerald-700 dark:text-emerald-400">
                        ✓ Terhubung via Google
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleSignOut}
                    className="font-mono text-[10px] font-black uppercase bg-white dark:bg-[#161b22] text-gray-950 dark:text-[#e6edf3] border-2 border-gray-950 dark:border-[#3d444d] px-2.5 py-1.5 rounded-lg hover:bg-[#FF4D8D] hover:text-white transition-colors inline-flex items-center gap-1.5 cursor-pointer shrink-0"
                  >
                    <LogOut className="w-3 h-3" />
                    <span>Keluar</span>
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={handleGoogleSignIn}
                  disabled={signingIn}
                  className="w-full bg-white dark:bg-[#1c232c] hover:bg-[#FACC15] text-gray-950 dark:text-[#e6edf3] hover:text-gray-950 border-2 border-gray-950 dark:border-[#3d444d] rounded-xl px-4 py-3 font-mono text-xs font-black uppercase shadow-[3px_3px_0px_0px_#0a0a0a] dark:shadow-[3px_3px_0px_0px_rgba(230,237,243,0.22)] transition-all flex items-center justify-center gap-2.5 cursor-pointer"
                >
                  <GoogleLogoIcon />
                  <span>
                    {signingIn
                      ? 'Menghubungkan akun Google...'
                      : 'Masuk dengan Google (1x Klik)'}
                  </span>
                </button>
              )}
            </div>
          ) : (
            <>
              <div className="ax-field !mb-0">
                <label htmlFor="guestbook-name">Nama</label>
                <input
                  id="guestbook-name"
                  name="guestName"
                  type="text"
                  maxLength={50}
                  placeholder="Masukkan nama kamu"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                />
              </div>

              <div>
                <label
                  htmlFor="guestbook-avatar"
                  className="block font-mono text-[11px] font-extrabold uppercase tracking-[0.08em] mb-1.5 text-gray-950 dark:text-[#e6edf3]"
                >
                  Foto Profil (opsional)
                </label>
                <input
                  ref={fileInputRef}
                  id="guestbook-avatar"
                  type="file"
                  accept="image/*"
                  onChange={handlePickGuestAvatar}
                  className="hidden"
                />
                {guestAvatarDataUrl ? (
                  <div className="bg-[#F4F2EB] dark:bg-[#1c232c] border-2 border-gray-950 dark:border-[#3d444d] rounded-xl p-2.5 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <img
                        src={guestAvatarDataUrl}
                        alt="Preview Foto Profil"
                        className="w-9 h-9 rounded-full object-cover border-2 border-gray-950 shrink-0"
                      />
                      <span className="font-mono text-xs font-bold text-gray-950 dark:text-[#e6edf3] truncate">
                        {guestAvatarName}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={clearGuestAvatar}
                      aria-label="Hapus foto profil"
                      className="p-1.5 rounded-lg border border-gray-950 bg-white hover:bg-[#FF4D8D] hover:text-white text-gray-950 transition-colors cursor-pointer shrink-0"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  <label
                    htmlFor="guestbook-avatar"
                    className="w-full bg-[#F4F2EB] dark:bg-[#1c232c] hover:bg-white dark:hover:bg-[#21262d] border-2 border-dashed border-gray-950 dark:border-[#3d444d] rounded-xl px-4 py-2.5 font-mono text-xs font-bold text-gray-950 dark:text-[#e6edf3] flex items-center justify-center gap-2 cursor-pointer transition-colors"
                  >
                    <ImagePlus className="w-4 h-4 shrink-0" />
                    <span>Pilih Foto Profil (atau pakai inisial nama)</span>
                  </label>
                )}
                <p className="font-mono text-[10px] text-gray-500 dark:text-[#9aa7b4] mt-1 text-center">
                  Ukuran file maksimal 5 MB • Kosongkan untuk avatar inisial otomatis
                </p>
              </div>
            </>
          )}

          <div className="ax-field !mb-0">
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="guestbook-message" className="!mb-0">
                Komentar
              </label>
              <span className="font-mono text-[10px] font-bold text-gray-500 dark:text-[#9aa7b4]">
                {message.length}/{MAX_MESSAGE_LEN}
              </span>
            </div>
            <textarea
              id="guestbook-message"
              name="comment"
              maxLength={MAX_MESSAGE_LEN}
              placeholder="Tulis komentar kamu di sini..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="!min-h-[96px]"
            />
          </div>

          <button
            type="submit"
            disabled={submitting || signingIn}
            className="ax-btn w-full justify-center !bg-[#0038FF] !text-white hover:!bg-[#FF4D8D]"
          >
            {submitting ? (
              <span className="inline-block w-3.5 h-3.5 border-2 border-white border-r-transparent rounded-full animate-spin" />
            ) : (
              <Send className="w-4 h-4" />
            )}
            <span>
              {mode === 'google' && !user
                ? 'Masuk Google & Kirim Komentar'
                : submitting
                ? 'Mengirim Komentar...'
                : 'Kirim Komentar'}
            </span>
          </button>

          {feedback && (
            <p
              role="status"
              aria-live="polite"
              className={`font-mono text-xs font-bold p-2.5 border-2 border-gray-950 rounded-xl text-center ${
                feedback.tone === 'error'
                  ? 'bg-[#ffd3dd] text-gray-950'
                  : 'bg-[#a8f0d0] text-gray-950'
              }`}
            >
              {feedback.text}
            </p>
          )}
        </form>

        {/* COMMENTS FEED */}
        <div className="mt-6 pt-4 border-t-2 border-gray-950 dark:border-[#3d444d]">
          {loadingComments ? (
            <p className="font-mono text-xs text-gray-500 dark:text-[#9aa7b4] py-6 text-center">
              Memuat komentar...
            </p>
          ) : comments.length === 0 ? (
            <p className="font-mono text-xs text-gray-500 dark:text-[#9aa7b4] py-6 text-center bg-[#F4F2EB] dark:bg-[#1c232c] border border-dashed border-gray-400 dark:border-[#3d444d] rounded-xl">
              Belum ada komentar. Jadilah yang pertama mengirim pesan!
            </p>
          ) : (
            <ul className="space-y-3 max-h-[340px] overflow-y-auto pr-1">
              {comments.map((item) => {
                const canDelete =
                  Boolean(user) &&
                  (isAdmin || (!item.isGuest && user?.uid === item.authorUid));
                return (
                  <li
                    key={item.id}
                    className="bg-[#F4F2EB] dark:bg-[#1c232c] border-2 border-gray-950 dark:border-[#3d444d] rounded-2xl p-3.5 flex items-start gap-3"
                  >
                    <AvatarBadge
                      name={item.authorName}
                      photoUrl={item.authorPhotoUrl}
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5 min-w-0">
                          <span className="font-mono text-xs font-black text-gray-950 dark:text-[#e6edf3] truncate">
                            {item.authorName}
                          </span>
                          {!item.isGuest && (
                            <span
                              title="Terverifikasi via Google"
                              className="inline-block w-2 h-2 rounded-full bg-emerald-500 border border-gray-950 shrink-0"
                            />
                          )}
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className="font-mono text-[10px] font-bold text-gray-500 dark:text-[#9aa7b4]">
                            {formatRelativeTime(item.createdAt)}
                          </span>
                          {canDelete && (
                            <button
                              type="button"
                              onClick={() => handleDelete(item.id)}
                              disabled={deletingId === item.id}
                              aria-label="Hapus komentar"
                              title="Hapus komentar"
                              className="text-gray-500 hover:text-[#e11d48] dark:text-[#9aa7b4] dark:hover:text-[#FF4D8D] transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </div>
                      <p className="font-mono text-xs text-gray-800 dark:text-[#c9d1d9] mt-1 leading-relaxed break-words whitespace-pre-wrap">
                        {item.message}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};
