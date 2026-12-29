import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Download,
  Film,
  Mic,
  Play,
  RotateCcw,
  Share2,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { arcadeAudio, PROMO_VOICEOVER_URL } from '../game/audio';
import {
  getPromoClipInfo,
  PROMO_CLIPS,
  PromoAspect,
  PromoClipId,
  PromoDirector,
} from '../game/promoDirector';
import { FACEBOOK_SHARE_URL } from '../game/shareLinks';

interface PromoTrailerModalProps {
  open: boolean;
  onClose: () => void;
  muted: boolean;
  onToggleMute: () => void;
}

function pickSupportedMimeType(hasAudio: boolean): {
  mimeType: string;
  ext: 'mp4' | 'webm';
} {
  if (typeof MediaRecorder === 'undefined') {
    return { mimeType: '', ext: 'webm' };
  }
  const candidates: Array<{ mimeType: string; ext: 'mp4' | 'webm' }> = hasAudio
    ? [
        { mimeType: 'video/mp4;codecs=avc1.42E01E,mp4a.40.2', ext: 'mp4' },
        { mimeType: 'video/mp4', ext: 'mp4' },
        { mimeType: 'video/webm;codecs=vp9,opus', ext: 'webm' },
        { mimeType: 'video/webm;codecs=vp8,opus', ext: 'webm' },
        { mimeType: 'video/webm', ext: 'webm' },
      ]
    : [
        { mimeType: 'video/mp4;codecs=avc1.42E01E', ext: 'mp4' },
        { mimeType: 'video/mp4', ext: 'mp4' },
        { mimeType: 'video/webm;codecs=vp9', ext: 'webm' },
        { mimeType: 'video/webm;codecs=vp8', ext: 'webm' },
        { mimeType: 'video/webm', ext: 'webm' },
      ];
  for (const c of candidates) {
    try {
      if (MediaRecorder.isTypeSupported(c.mimeType)) {
        return c;
      }
    } catch {
      // ignore unsupported query
    }
  }
  return { mimeType: '', ext: 'webm' };
}

function formatSec(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

export const PromoTrailerModal: React.FC<PromoTrailerModalProps> = ({
  open,
  onClose,
  muted,
  onToggleMute,
}) => {
  const [clipId, setClipId] = useState<PromoClipId>('full_ad');
  const [aspect, setAspect] = useState<PromoAspect>('9:16');
  const [elapsed, setElapsed] = useState(0);
  const [preparing, setPreparing] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [recordingSupported, setRecordingSupported] = useState(true);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [videoExt, setVideoExt] = useState<'mp4' | 'webm'>('webm');
  const [showPlaybackVideo, setShowPlaybackVideo] = useState(false);
  const [showVoiceoverPlayer, setShowVoiceoverPlayer] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const directorRef = useRef<PromoDirector | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<BlobPart[]>([]);
  const rafRef = useRef<number>(0);
  const runIdRef = useRef<number>(0);
  const mutedRef = useRef(muted);
  mutedRef.current = muted;

  const revokeVideoUrl = useCallback(() => {
    setVideoUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return null;
    });
  }, []);

  const stopRecordingAndMusic = useCallback(() => {
    runIdRef.current += 1;
    cancelAnimationFrame(rafRef.current);
    arcadeAudio.stopPromoSoundtrack();
    arcadeAudio.stopMusic();
    arcadeAudio.stopRecordingStream();
    const rec = recorderRef.current;
    if (rec && rec.state !== 'inactive') {
      try {
        rec.stop();
      } catch {
        // ignore recorder stop errors
      }
    }
    recorderRef.current = null;
  }, []);

  const startTrailer = useCallback(
    async (targetAspect: PromoAspect, targetClipId: PromoClipId) => {
      stopRecordingAndMusic();
      const myRunId = runIdRef.current;
      revokeVideoUrl();
      setShowPlaybackVideo(false);
      setElapsed(0);
      setPlaying(false);
      setPreparing(true);

      const canvas = canvasRef.current;
      if (!canvas) {
        setPreparing(false);
        return;
      }

      if (!directorRef.current) {
        directorRef.current = new PromoDirector(targetAspect, targetClipId);
      } else {
        directorRef.current.reset(targetAspect, targetClipId);
      }

      const director = directorRef.current;
      const clipInfo = getPromoClipInfo(targetClipId);
      const dims = director.getOutputDimensions();
      canvas.width = dims.width;
      canvas.height = dims.height;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        setPreparing(false);
        return;
      }

      // Unlock audio and preload fight sprites (+ voiceover/theme when recording the full voiced ad)
      arcadeAudio.unlock();
      arcadeAudio.stopTitleMusic(0);
      try {
        await Promise.all([
          clipInfo.hasVoiceover
            ? arcadeAudio.preparePromoAudio()
            : Promise.resolve(),
          director.preloadAssets(),
        ]);
      } catch {
        // Proceed even if a non-critical preload timed out
      }

      if (runIdRef.current !== myRunId) {
        setPreparing(false);
        return;
      }

      // Re-reset right after preload so elapsed starts cleanly at 0.00s
      director.reset(targetAspect, targetClipId);
      setPreparing(false);
      setPlaying(true);

      // Start MediaRecorder capturing live game canvas + audio stream (voiceover + theme + SFX)
      chunksRef.current = [];
      const canCapture =
        typeof canvas.captureStream === 'function' &&
        typeof MediaRecorder !== 'undefined';
      setRecordingSupported(canCapture);

      if (canCapture) {
        try {
          const videoStream = canvas.captureStream(30);
          const audioStream = arcadeAudio.getRecordingStream();
          const combined = new MediaStream();
          videoStream.getVideoTracks().forEach((t) => combined.addTrack(t));
          const audioTracks = audioStream ? audioStream.getAudioTracks() : [];
          audioTracks.forEach((t) => combined.addTrack(t));

          const { mimeType, ext } = pickSupportedMimeType(audioTracks.length > 0);
          setVideoExt(ext);
          const rec = mimeType
            ? new MediaRecorder(combined, {
                mimeType,
                videoBitsPerSecond: 5_000_000,
              })
            : new MediaRecorder(combined);

          rec.ondataavailable = (ev) => {
            if (ev.data && ev.data.size > 0) {
              chunksRef.current.push(ev.data);
            }
          };
          rec.onstop = () => {
            if (chunksRef.current.length > 0) {
              const blob = new Blob(chunksRef.current, {
                type: mimeType || 'video/webm',
              });
              const url = URL.createObjectURL(blob);
              setVideoUrl(url);
            }
          };
          rec.start(250);
          recorderRef.current = rec;
        } catch {
          setRecordingSupported(false);
        }
      }

      // Launch voiceover + theme soundtrack only for full voiced commercial; short clips record crisp fight SFX
      if (clipInfo.hasVoiceover) {
        arcadeAudio.startPromoSoundtrack();
      }

      let lastTs = performance.now();
      let hudTick = 0;

      const tick = (now: number) => {
        if (runIdRef.current !== myRunId) return;
        const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
        lastTs = now;

        try {
          director.stepAndRender(ctx, dt);
          hudTick += dt;
          if (hudTick >= 0.08 || director.isFinished()) {
            hudTick = 0;
            setElapsed(director.getElapsed());
          }
        } catch (err) {
          console.error('Promo preview frame error:', err);
        }

        if (director.isFinished()) {
          setPlaying(false);
          arcadeAudio.stopPromoSoundtrack();
          arcadeAudio.stopRecordingStream();
          const rec = recorderRef.current;
          if (rec && rec.state !== 'inactive') {
            try {
              rec.stop();
            } catch {
              // ignore
            }
          }
          recorderRef.current = null;
          return;
        }

        rafRef.current = requestAnimationFrame(tick);
      };

      // Render frame 0 immediately
      try {
        director.stepAndRender(ctx, 0.016);
      } catch (err) {
        console.error('Promo initial frame error:', err);
      }
      rafRef.current = requestAnimationFrame(tick);
    },
    [revokeVideoUrl, stopRecordingAndMusic]
  );

  useEffect(() => {
    if (!open) {
      stopRecordingAndMusic();
      return;
    }
    const timer = window.setTimeout(() => {
      void startTrailer(aspect, clipId);
    }, 60);

    return () => {
      clearTimeout(timer);
      stopRecordingAndMusic();
    };
  }, [open, aspect, clipId, startTrailer, stopRecordingAndMusic]);

  useEffect(() => {
    return () => {
      revokeVideoUrl();
    };
  }, [revokeVideoUrl]);

  if (!open) return null;

  const activeClip = getPromoClipInfo(clipId);
  const progressPct = Math.min(100, (elapsed / activeClip.durationSec) * 100);
  const fileName = `box-city-${activeClip.fileSlug}-${aspect === '9:16' ? '9x16' : '16x9'}.${videoExt}`;

  const handleSaveClipEarly = () => {
    stopRecordingAndMusic();
    setPlaying(false);
  };

  const handleClose = () => {
    stopRecordingAndMusic();
    if (!mutedRef.current) {
      arcadeAudio.startTitleMusic();
    }
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-label="Box City Promo Video"
    >
      <div className="w-full max-w-4xl bg-[#111626] border border-slate-700/80 rounded-xl p-4 sm:p-5 shadow-2xl flex flex-col gap-3 max-h-[94dvh]">
        {/* Header */}
        <div className="flex items-center justify-between gap-3 shrink-0">
          <div className="min-w-0">
            <h2 className="font-pixel text-xs sm:text-sm text-amber-400 truncate">
              BOX CITY PROMO CLIPS
            </h2>
            <p className="font-arcade text-xs text-slate-400 mt-0.5 truncate">
              {aspect === '9:16' ? '720×1280 Vertical' : '1280×720 Horizontal'} · {Math.round(activeClip.durationSec)}s · {activeClip.description}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="flex items-center gap-1 bg-[#0b0e18] p-1 rounded-lg border border-slate-800">
              <button
                type="button"
                onClick={() => setAspect('9:16')}
                className={`min-h-[38px] px-2.5 rounded-md font-arcade text-xs font-bold whitespace-nowrap cursor-pointer transition-colors ${
                  aspect === '9:16'
                    ? 'bg-blue-700 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                9:16 TikTok
              </button>
              <button
                type="button"
                onClick={() => setAspect('16:9')}
                className={`min-h-[38px] px-2.5 rounded-md font-arcade text-xs font-bold whitespace-nowrap cursor-pointer transition-colors ${
                  aspect === '16:9'
                    ? 'bg-blue-700 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                16:9 Feed
              </button>
            </div>

            <button
              type="button"
              onClick={onToggleMute}
              aria-label={muted ? 'Unmute promo audio' : 'Mute promo audio'}
              className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer"
            >
              {muted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
            </button>

            <button
              type="button"
              onClick={handleClose}
              aria-label="Close promo video"
              className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Clip Selector */}
        <div className="flex items-center gap-2 overflow-x-auto pb-0.5 shrink-0">
          {PROMO_CLIPS.map((clip) => (
            <button
              key={clip.id}
              type="button"
              onClick={() => setClipId(clip.id)}
              className={`min-h-[38px] px-3 rounded-lg font-arcade text-xs font-bold whitespace-nowrap cursor-pointer border transition-colors ${
                clipId === clip.id
                  ? 'bg-amber-500 text-slate-950 border-amber-400'
                  : 'bg-[#0b0e18] text-slate-300 border-slate-800 hover:text-white hover:border-slate-600'
              }`}
            >
              {clip.label}
            </button>
          ))}
        </div>

        {/* Video Viewport */}
        <div className="relative flex-1 min-h-0 flex items-center justify-center bg-[#070910] rounded-lg border border-slate-800 overflow-hidden p-2">
          {showPlaybackVideo && videoUrl ? (
            <video
              src={videoUrl}
              controls
              autoPlay
              playsInline
              className={`rounded-md bg-black object-contain ${
                aspect === '16:9'
                  ? 'w-full max-h-[50dvh] aspect-video'
                  : 'h-[50dvh] max-w-full aspect-[9/16]'
              }`}
            />
          ) : null}
          <canvas
            ref={canvasRef}
            className={`rounded-md bg-black object-contain ${
              showPlaybackVideo && videoUrl ? 'hidden' : ''
            } ${
              aspect === '16:9'
                ? 'w-full max-h-[50dvh] aspect-video'
                : 'h-[50dvh] max-w-full aspect-[9/16]'
            }`}
          />
          {preparing && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/85 gap-2">
              <div className="w-8 h-8 rounded-full border-2 border-amber-400 border-t-transparent animate-spin" />
              <p className="font-arcade text-xs font-bold text-amber-300">
                {activeClip.hasVoiceover
                  ? 'Preparing Voiceover, Box City Theme & Ring Footage...'
                  : 'Preparing Ring Footage...'}
              </p>
            </div>
          )}
        </div>

        {/* Progress Bar */}
        <div className="shrink-0 space-y-1.5">
          <div className="flex items-center justify-between text-xs font-arcade text-slate-300 tabular-nums">
            <span>
              {preparing
                ? 'Loading fighters & arena...'
                : playing
                ? `Recording ${activeClip.shortLabel}...`
                : videoUrl
                ? `${activeClip.shortLabel} ready to download`
                : 'Preview paused'}
            </span>
            <span>
              {formatSec(elapsed)} / {formatSec(activeClip.durationSec)}
            </span>
          </div>
          <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-amber-400 transition-all duration-100"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => void startTrailer(aspect, clipId)}
              className="min-h-[44px] px-4 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-100 font-arcade text-xs font-bold flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <RotateCcw className="w-4 h-4 shrink-0" />
              <span>{playing || preparing ? 'Restart' : 'Replay Clip'}</span>
            </button>

            {playing && recordingSupported && (
              <button
                type="button"
                onClick={handleSaveClipEarly}
                className="min-h-[44px] px-4 rounded-lg bg-amber-600/90 hover:bg-amber-500 text-white font-arcade text-xs font-bold flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
              >
                <Film className="w-4 h-4 shrink-0" />
                <span>Finish &amp; Save Now</span>
              </button>
            )}

            {videoUrl && (
              <button
                type="button"
                onClick={() => setShowPlaybackVideo((v) => !v)}
                className="min-h-[44px] px-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-100 font-arcade text-xs font-bold flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
              >
                <Play className="w-4 h-4 shrink-0" />
                <span>{showPlaybackVideo ? 'Live View' : 'Play Video File'}</span>
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={() => setShowVoiceoverPlayer((v) => !v)}
              className="min-h-[44px] px-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-500/40 font-arcade text-xs font-bold flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <Mic className="w-4 h-4 shrink-0" />
              <span>{showVoiceoverPlayer ? 'Hide Audio' : 'Play Commentary'}</span>
            </button>

            <a
              href={PROMO_VOICEOVER_URL}
              download="box-city-commentary.mp3"
              className="min-h-[44px] px-3.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-arcade text-xs font-bold flex items-center gap-1.5 whitespace-nowrap"
            >
              <Download className="w-4 h-4 shrink-0" />
              <span>Commentary .MP3</span>
            </a>

            <a
              href={FACEBOOK_SHARE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-4 rounded-lg bg-[#1877F2] hover:bg-[#166fe5] text-white font-arcade text-xs font-bold flex items-center gap-1.5 whitespace-nowrap"
            >
              <Share2 className="w-4 h-4 shrink-0" />
              <span>Share Link</span>
            </a>

            {videoUrl ? (
              <a
                href={videoUrl}
                download={fileName}
                className="min-h-[44px] px-4 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-pixel text-[11px] flex items-center gap-2 whitespace-nowrap"
              >
                <Download className="w-4 h-4 shrink-0" />
                <span>DOWNLOAD .{videoExt.toUpperCase()}</span>
              </a>
            ) : (
              <button
                type="button"
                disabled
                className="min-h-[44px] px-4 rounded-lg bg-slate-800/70 text-slate-400 font-arcade text-xs font-bold flex items-center gap-2 whitespace-nowrap cursor-not-allowed"
              >
                <Download className="w-4 h-4 shrink-0" />
                <span>
                  {recordingSupported ? 'Capturing Video...' : 'Capture Unavailable'}
                </span>
              </button>
            )}
          </div>
        </div>

        {showVoiceoverPlayer && (
          <div className="shrink-0 bg-[#0b0e18] border border-amber-500/40 rounded-lg p-2.5 flex items-center gap-3">
            <span className="font-arcade text-xs font-bold text-amber-300 whitespace-nowrap shrink-0">
              Commentary Only (53s MP3)
            </span>
            <audio
              src={PROMO_VOICEOVER_URL}
              controls
              preload="metadata"
              className="w-full h-9"
            />
          </div>
        )}
      </div>
    </div>
  );
};
