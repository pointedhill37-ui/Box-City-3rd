import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import cutsceneRingEntryUrl from '../assets/images/cutscene_ring_entry_1796446461397.jpg';
import stage7LouisvilleUrl from '../assets/images/stage7_comic_louisville_1796355505782.jpg';
import { CutsceneSnapshot } from '../game/types';
import { areImageUrlsReady, preloadImageUrls } from '../game/preload';
import { KipLoadingScreen } from './LoadingScreen';

const GREATEST_CLOSEUP_URL = '/assets/sprites/champ_greatest_closeup.png';
const SMOKES_GYM_INTRO_COMIC_URL =
  '/assets/aistudio/Screenshot_20261219_004543_Google_fffe5e06.jpg';
const SMOKE_UNDERDOG_WINS_COMIC_URL =
  '/assets/aistudio/Screenshot_20261219_004222_Google_9c405318.jpg';
const SMOKE_WINS_COMIC_URL =
  '/assets/aistudio/Screenshot_20261219_004209_Google_6b1e385f.jpg';
const STONE_HANDS_GYM_INTRO_COMIC_URL =
  '/assets/aistudio/Screenshot_20261219_164023_Google_b440caed.jpg';
const STONE_UNDERDOG_WINS_COMIC_URL =
  '/assets/aistudio/Screenshot_20261220_093318_Google_0ed553c6.jpg';
const STONE_WINS_COMIC_URL =
  '/assets/aistudio/Screenshot_20261219_165059_Google_1b031f66.jpg';
const GHOST_INTRO_COMIC_URL =
  '/assets/aistudio/Screenshot_20261220_112906_Google_660aaea9.jpg';
const HITMAN_GYM_INTRO_COMIC_URL =
  '/assets/aistudio/Screenshot_20261218_223947_Google_9d84e532.jpg';
const HITMAN_UNDERDOG_WINS_COMIC_URL =
  '/assets/aistudio/Screenshot_20261219_123915_Google_e405312e.jpg';
const HITMAN_WINS_COMIC_URL =
  '/assets/aistudio/Screenshot_20261219_123143_Google_f4a12399.jpg';
const BIG_G_BACKYARD_COMIC_URL =
  '/assets/aistudio/Screenshot_20261205_153912_2c5a79ae.jpg';
const BIG_G_UNDERDOG_WINS_COMIC_URL =
  '/assets/aistudio/Screenshot_20261219_190454_eefb9043.jpg';
const BIG_G_WINS_COMIC_URL =
  '/assets/aistudio/Screenshot_20261219_184650_2b92f652.jpg';
const CLOWN_BOXER_INTRO_COMIC_URL = '/assets/cutscenes/clown_boxer_intro.jpg';
const GYPSY_KING_COMIC_URL =
  '/assets/aistudio/Screenshot_20261205_180231_Gallery_1f789680.jpg';
const GYPSY_UNDERDOG_WINS_COMIC_URL =
  '/assets/aistudio/Screenshot_20261206_015624_Google_6d148fa8.jpg';
const GYPSY_WINS_COMIC_URL =
  '/assets/aistudio/Screenshot_20261206_015052_Google_ed7c59fc.jpg';
const DRAGON_INTRO_COMIC_URL = '/assets/cutscenes/dragon_intro.jpg';
const POP_MAN_GYM_COMIC_URL =
  '/assets/aistudio/Screenshot_20261218_221220_Google_016d5161.jpg';
const POP_MAN_UNDERDOG_WINS_COMIC_URL =
  '/assets/aistudio/Screenshot_20261219_120130_Google_88dd6033.jpg';
const POP_MAN_WINS_COMIC_URL =
  '/assets/aistudio/Screenshot_20261219_120413_Google_7c52a686.jpg';
const RUSH_TWINS_INTRO_COMIC_URL = '/assets/cutscenes/rush_twins_intro.jpg';
const SWEET_SCIENCE_GYM_INTRO_COMIC_URL =
  '/assets/aistudio/Screenshot_20261218_220434_Google_90ae32cc.jpg';
const SWEET_SCIENCE_UNDERDOG_WINS_COMIC_URL =
  '/assets/aistudio/Screenshot_20261219_201942_ee2c2963.jpg';
const SWEET_SCIENCE_WINS_COMIC_URL =
  '/assets/aistudio/Screenshot_20261219_200852_bd222312.jpg';
const SUBWAY_STATION_EXIT_COMIC_URL =
  '/assets/aistudio/Screenshot_20261219_191934_1fd41bdc.jpg';
const SUBWAY_STAIRS_AMBUSH_COMIC_URL =
  '/assets/aistudio/Screenshot_20261225_133923_Google_b7e80367.jpg';
const CHAMP_TOWER_ENTRANCE_COMIC_URL =
  '/assets/aistudio/Screenshot_20261219_192812_7bda29f7.jpg';
const WHITE_TIGER_INTRO_COMIC_URL =
  '/assets/aistudio/Screenshot_20261212_092842_Google_02f7f78f.jpg';
const CHAMP_PENTHOUSE_COMIC_URL =
  '/assets/cutscenes/champ_rooftop_intro.jpg?v=1';
const CHAMP_WINS_COMIC_URL =
  '/assets/cutscenes/champ_wins_rooftop.jpg?v=1';
const CHAMP_DEFEATED_1_COMIC_URL =
  '/assets/cutscenes/champ_defeated_story.jpg?v=1';
const GREATEST_INTRO_COMIC_URL =
  '/assets/aistudio/Screenshot_20261218_210019_Google_a425fc22.jpg';
const GREATEST_UNDERDOG_WINS_COMIC_URL =
  '/assets/aistudio/Screenshot_20261218_211458_Google_6a37db06.jpg';
const GREATEST_WINS_COMIC_URL =
  '/assets/aistudio/Screenshot_20261218_210949_Gallery_5bacccfd.jpg';

const preloadedCutsceneUrls = new Set<string>();

function queueCutsceneUrls(urls: string[]): void {
  if (typeof Image === 'undefined') return;
  const pending = urls.filter((src) => !preloadedCutsceneUrls.has(src));
  if (pending.length === 0) return;
  for (const src of pending) {
    preloadedCutsceneUrls.add(src);
  }
  void preloadImageUrls(pending, undefined, 20000, 'low');
}

function getCutsceneImageUrls(cutscene: CutsceneSnapshot): string[] {
  switch (cutscene.id) {
    case 'smokes_gym_intro':
      return [SMOKES_GYM_INTRO_COMIC_URL];
    case 'stone_hands_gym_intro':
      return [STONE_HANDS_GYM_INTRO_COMIC_URL];
    case 'ghost_intro':
      return [GHOST_INTRO_COMIC_URL];
    case 'hitman_gym_intro':
      return [HITMAN_GYM_INTRO_COMIC_URL];
    case 'dragon_intro':
      return [DRAGON_INTRO_COMIC_URL];
    case 'pop_man_gym_intro':
      return [POP_MAN_GYM_COMIC_URL];
    case 'rush_twins_intro':
      return [RUSH_TWINS_INTRO_COMIC_URL];
    case 'sweet_science_gym_intro':
      return [SWEET_SCIENCE_GYM_INTRO_COMIC_URL];
    case 'clown_boxer_intro':
      return [CLOWN_BOXER_INTRO_COMIC_URL];
    case 'gypsy_king_intro':
      return [GYPSY_KING_COMIC_URL];
    case 'big_g_backyard_intro':
      return [BIG_G_BACKYARD_COMIC_URL];
    case 'greatest_ring_intro':
      return [GREATEST_INTRO_COMIC_URL];
    case 'subway_station_exit':
      return [SUBWAY_STATION_EXIT_COMIC_URL];
    case 'subway_stairs_ambush':
      return [SUBWAY_STAIRS_AMBUSH_COMIC_URL];
    case 'champ_tower_entrance':
      return [CHAMP_TOWER_ENTRANCE_COMIC_URL];
    case 'white_tiger_intro':
      return [WHITE_TIGER_INTRO_COMIC_URL];
    case 'champ_penthouse_intro':
      return [CHAMP_PENTHOUSE_COMIC_URL];
    default:
      return cutscene.step === 2
        ? [stage7LouisvilleUrl, GREATEST_CLOSEUP_URL]
        : [cutsceneRingEntryUrl];
  }
}

export function preloadCutsceneImages(stageNumber?: number): void {
  if (typeof Image === 'undefined') return;
  switch (stageNumber) {
    case 1:
      queueCutsceneUrls([
        SMOKES_GYM_INTRO_COMIC_URL,
        SMOKE_UNDERDOG_WINS_COMIC_URL,
        SMOKE_WINS_COMIC_URL,
      ]);
      return;
    case 2:
      queueCutsceneUrls([
        STONE_HANDS_GYM_INTRO_COMIC_URL,
        STONE_UNDERDOG_WINS_COMIC_URL,
        STONE_WINS_COMIC_URL,
      ]);
      return;
    case 3:
      queueCutsceneUrls([
        GHOST_INTRO_COMIC_URL,
        HITMAN_GYM_INTRO_COMIC_URL,
        HITMAN_UNDERDOG_WINS_COMIC_URL,
        HITMAN_WINS_COMIC_URL,
      ]);
      return;
    case 4:
      queueCutsceneUrls([
        DRAGON_INTRO_COMIC_URL,
        POP_MAN_GYM_COMIC_URL,
        POP_MAN_UNDERDOG_WINS_COMIC_URL,
        POP_MAN_WINS_COMIC_URL,
      ]);
      return;
    case 5:
      queueCutsceneUrls([
        RUSH_TWINS_INTRO_COMIC_URL,
        SWEET_SCIENCE_GYM_INTRO_COMIC_URL,
        SWEET_SCIENCE_UNDERDOG_WINS_COMIC_URL,
        SWEET_SCIENCE_WINS_COMIC_URL,
      ]);
      return;
    case 6:
      queueCutsceneUrls([
        CLOWN_BOXER_INTRO_COMIC_URL,
        GYPSY_KING_COMIC_URL,
        GYPSY_UNDERDOG_WINS_COMIC_URL,
        GYPSY_WINS_COMIC_URL,
      ]);
      return;
    case 7:
      queueCutsceneUrls([
        BIG_G_BACKYARD_COMIC_URL,
        BIG_G_UNDERDOG_WINS_COMIC_URL,
        BIG_G_WINS_COMIC_URL,
      ]);
      return;
    case 8:
      queueCutsceneUrls([
        GREATEST_INTRO_COMIC_URL,
        GREATEST_UNDERDOG_WINS_COMIC_URL,
        GREATEST_WINS_COMIC_URL,
      ]);
      return;
    case 9:
      queueCutsceneUrls([
        SUBWAY_STATION_EXIT_COMIC_URL,
        SUBWAY_STAIRS_AMBUSH_COMIC_URL,
        CHAMP_TOWER_ENTRANCE_COMIC_URL,
        WHITE_TIGER_INTRO_COMIC_URL,
        CHAMP_PENTHOUSE_COMIC_URL,
        CHAMP_WINS_COMIC_URL,
        CHAMP_DEFEATED_1_COMIC_URL,
      ]);
      return;
    default:
      if (stageNumber === undefined) {
        queueCutsceneUrls([cutsceneRingEntryUrl]);
      }
      return;
  }
}

interface CutsceneOverlayProps {
  cutscene: CutsceneSnapshot;
  onAdvance: () => void;
  onSkip: () => void;
}

export const CutsceneOverlay: React.FC<CutsceneOverlayProps> = ({
  cutscene,
  onAdvance,
  onSkip,
}) => {
  const cutsceneSignature = `${cutscene.id}:${cutscene.step}`;
  const requiredUrls = useMemo(
    () => getCutsceneImageUrls(cutscene),
    [cutscene.id, cutscene.step]
  );
  const [readySignature, setReadySignature] = useState<string | null>(() =>
    areImageUrlsReady(requiredUrls) ? cutsceneSignature : null
  );
  const artworkReady =
    readySignature === cutsceneSignature || areImageUrlsReady(requiredUrls);
  const [fadePhase, setFadePhase] = useState<'entering' | 'visible' | 'exiting'>(
    'entering'
  );
  const exitTimerRef = useRef<number | null>(null);

  useEffect(() => {
    let cancelled = false;
    if (areImageUrlsReady(requiredUrls)) {
      setReadySignature(cutsceneSignature);
      return;
    }
    void preloadImageUrls(requiredUrls, undefined, 15000, 'high').then(() => {
      if (!cancelled) setReadySignature(cutsceneSignature);
    });
    return () => {
      cancelled = true;
    };
  }, [cutsceneSignature, requiredUrls]);

  useEffect(() => {
    if (cutscene.id === 'smokes_gym_intro') preloadCutsceneImages(1);
    else if (cutscene.id === 'stone_hands_gym_intro') preloadCutsceneImages(2);
    else if (
      cutscene.id === 'ghost_intro' ||
      cutscene.id === 'hitman_gym_intro'
    )
      preloadCutsceneImages(3);
    else if (
      cutscene.id === 'dragon_intro' ||
      cutscene.id === 'pop_man_gym_intro'
    )
      preloadCutsceneImages(4);
    else if (
      cutscene.id === 'rush_twins_intro' ||
      cutscene.id === 'sweet_science_gym_intro'
    )
      preloadCutsceneImages(5);
    else if (
      cutscene.id === 'clown_boxer_intro' ||
      cutscene.id === 'gypsy_king_intro'
    )
      preloadCutsceneImages(6);
    else if (cutscene.id === 'big_g_backyard_intro') preloadCutsceneImages(7);
    else if (
      cutscene.id === 'subway_station_exit' ||
      cutscene.id === 'subway_stairs_ambush' ||
      cutscene.id === 'champ_tower_entrance' ||
      cutscene.id === 'white_tiger_intro' ||
      cutscene.id === 'champ_penthouse_intro'
    ) {
      preloadCutsceneImages(9);
    } else {
      preloadCutsceneImages(8);
    }
  }, [cutscene.id]);

  // Smooth fade-in once the cutscene image is decoded and ready
  useEffect(() => {
    if (!artworkReady) return;
    if (exitTimerRef.current !== null) {
      window.clearTimeout(exitTimerRef.current);
      exitTimerRef.current = null;
    }
    setFadePhase('entering');
    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        setFadePhase('visible');
      });
    });
    return () => {
      cancelAnimationFrame(raf1);
      if (raf2) cancelAnimationFrame(raf2);
      if (exitTimerRef.current !== null) {
        window.clearTimeout(exitTimerRef.current);
        exitTimerRef.current = null;
      }
    };
  }, [cutscene.id, artworkReady]);

  const handleFadeOutAdvance = useCallback(() => {
    if (fadePhase === 'exiting') return;
    setFadePhase('exiting');
    if (exitTimerRef.current !== null) {
      window.clearTimeout(exitTimerRef.current);
    }
    exitTimerRef.current = window.setTimeout(() => {
      exitTimerRef.current = null;
      onAdvance();
    }, 520);
  }, [fadePhase, onAdvance]);

  const handleFadeOutSkip = useCallback(() => {
    if (fadePhase === 'exiting') return;
    setFadePhase('exiting');
    if (exitTimerRef.current !== null) {
      window.clearTimeout(exitTimerRef.current);
    }
    exitTimerRef.current = window.setTimeout(() => {
      exitTimerRef.current = null;
      onSkip();
    }, 520);
  }, [fadePhase, onSkip]);

  const isComicSplash =
    cutscene.id === 'smokes_gym_intro' ||
    cutscene.id === 'stone_hands_gym_intro' ||
    cutscene.id === 'ghost_intro' ||
    cutscene.id === 'hitman_gym_intro' ||
    cutscene.id === 'dragon_intro' ||
    cutscene.id === 'big_g_backyard_intro' ||
    cutscene.id === 'gypsy_king_intro' ||
    cutscene.id === 'clown_boxer_intro' ||
    cutscene.id === 'pop_man_gym_intro' ||
    cutscene.id === 'rush_twins_intro' ||
    cutscene.id === 'sweet_science_gym_intro' ||
    cutscene.id === 'greatest_ring_intro' ||
    cutscene.id === 'subway_station_exit' ||
    cutscene.id === 'subway_stairs_ambush' ||
    cutscene.id === 'champ_tower_entrance' ||
    cutscene.id === 'white_tiger_intro' ||
    cutscene.id === 'champ_penthouse_intro';

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.repeat || e.key !== 'Enter') return;
      e.preventDefault();
      if (fadePhase === 'visible') {
        handleFadeOutAdvance();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [fadePhase, handleFadeOutAdvance]);

  if (!artworkReady) {
    return <KipLoadingScreen />;
  }

  if (isComicSplash) {
    const isSmoke = cutscene.id === 'smokes_gym_intro';
    const isStoneHands = cutscene.id === 'stone_hands_gym_intro';
    const isGhost = cutscene.id === 'ghost_intro';
    const isHitman = cutscene.id === 'hitman_gym_intro';
    const isDragon = cutscene.id === 'dragon_intro';
    const isGypsy = cutscene.id === 'gypsy_king_intro';
    const isClownBoxer = cutscene.id === 'clown_boxer_intro';
    const isPopMan = cutscene.id === 'pop_man_gym_intro';
    const isRushTwins = cutscene.id === 'rush_twins_intro';
    const isSweetScience = cutscene.id === 'sweet_science_gym_intro';
    const isGreatest = cutscene.id === 'greatest_ring_intro';
    const isSubwayExit = cutscene.id === 'subway_station_exit';
    const isSubwayStairs = cutscene.id === 'subway_stairs_ambush';
    const isChampTower = cutscene.id === 'champ_tower_entrance';
    const isWhiteTiger = cutscene.id === 'white_tiger_intro';
    const isChampPenthouse = cutscene.id === 'champ_penthouse_intro';
    return (
      <div
        className="fixed inset-0 z-50 bg-black flex items-center justify-center p-2 sm:p-4"
        role="dialog"
        aria-modal="true"
        aria-label={
          isSmoke
            ? "Smoke's Boxing Gym face-off comic"
            : isStoneHands
            ? 'Stone Hands Gym entrance comic'
            : isGhost
            ? 'Ghost throwing a brick at Under Dog pre-fight comic'
            : isHitman
            ? "Hitman's Boxing Gym confrontation comic"
            : isDragon
            ? 'Dragon blocking Pop-Man Gym pre-fight comic'
            : isPopMan
            ? 'Pop-Man Gym confrontation comic'
            : isRushTwins
            ? 'The Rush Twins blocking the entrance to Club Sweet Science comic'
            : isSweetScience
            ? 'Sweet Science Boxing Gym face-off comic'
            : isClownBoxer
            ? 'Clown Boxer riding out on a tricycle outside Midway Carnival comic'
            : isGypsy
            ? 'Gypsy King carnival ring confrontation comic'
            : isGreatest
            ? 'The Greatest Coliseum ring confrontation comic'
            : isSubwayExit
            ? 'Under Dog stepping off the subway onto the station platform facing waiting street fighters'
            : isSubwayStairs
            ? 'Under Dog stepping through the subway turnstiles facing a crew of fighters blocking the exit stairs'
            : isChampTower
            ? "Under Dog exiting the subway steps and looking up at The Champ's skyscraper"
            : isWhiteTiger
            ? 'White Tiger pre-fight penthouse confrontation comic'
            : isChampPenthouse
            ? 'The Champ rooftop ring confrontation comic'
            : 'Big G backyard confrontation comic'
        }
      >
        <div
          className={`w-full ${
            isSubwayExit
              ? 'max-w-4xl max-h-[92dvh]'
              : isChampPenthouse
              ? 'max-w-3xl max-h-[94dvh]'
              : isSubwayStairs || isChampTower || isGypsy
              ? 'max-w-lg h-full max-h-[96dvh]'
              : 'max-w-2xl h-full max-h-[96dvh]'
          } flex flex-col bg-[#0c0f1a] border-2 border-amber-400 rounded-lg overflow-hidden shadow-2xl transition-opacity duration-500 ease-out ${
            fadePhase === 'visible' ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {/* Full Comic Splash Frame */}
          <div className="relative flex-1 min-h-0 w-full flex items-center justify-center bg-[#090b12] overflow-hidden">
            {isSmoke ? (
              <img
                src={SMOKES_GYM_INTRO_COMIC_URL}
                alt="Smoke and Under Dog facing off inside Smoke's Boxing Gym ring as Under Dog asks: Are you ready?"
                className="w-full h-full max-w-full max-h-full object-contain block drop-shadow-[0_10px_28px_rgba(0,0,0,0.85)]"
              />
            ) : isStoneHands ? (
              <svg
                viewBox="0 248 1080 1440"
                preserveAspectRatio="xMidYMid meet"
                role="img"
                aria-label="Under Dog entering Stone Hands Gym saying: I'm here for you, Stone Hands, as Stone Hands leans on the ring ropes and replies: My hands will break your face."
                className="w-full h-full max-w-full max-h-full block drop-shadow-[0_10px_28px_rgba(0,0,0,0.85)]"
              >
                <image
                  href={STONE_HANDS_GYM_INTRO_COMIC_URL}
                  x="0"
                  y="0"
                  width="1080"
                  height="2340"
                  preserveAspectRatio="none"
                />
              </svg>
            ) : isGhost ? (
              <img
                src={GHOST_INTRO_COMIC_URL}
                alt="Ghost tossing a red brick at Under Dog in the alley declaring: All you got is that right hand Underdog, you ain't got no skills!"
                className="w-full h-full max-w-full max-h-full object-contain block drop-shadow-[0_10px_28px_rgba(0,0,0,0.85)]"
              />
            ) : isHitman ? (
              <svg
                viewBox="0 248 1080 1440"
                preserveAspectRatio="xMidYMid meet"
                role="img"
                aria-label="Hitman jumping rope inside Hitman Boxing Gym telling Under Dog: Why you up in here, old man? You making a comeback, old man? Come on, let's do this so I can finish my workout!"
                className="w-full h-full max-w-full max-h-full block drop-shadow-[0_10px_28px_rgba(0,0,0,0.85)]"
              >
                <image
                  href={HITMAN_GYM_INTRO_COMIC_URL}
                  x="0"
                  y="0"
                  width="1080"
                  height="2340"
                  preserveAspectRatio="none"
                />
              </svg>
            ) : isDragon ? (
              <img
                src={DRAGON_INTRO_COMIC_URL}
                alt="Dragon waiting outside Pop-Man Gym telling Under Dog: You've come a long way, old man, just to be knocked out!"
                className="w-full h-full max-w-full max-h-full object-contain block drop-shadow-[0_10px_28px_rgba(0,0,0,0.85)]"
              />
            ) : isPopMan ? (
              <svg
                viewBox="0 248 1080 1440"
                preserveAspectRatio="xMidYMid meet"
                role="img"
                aria-label="Under Dog entering Pop-Man Gym as Pop-Man's girlfriend smiles and Pop-Man taunts him from the ropes before Under Dog wraps his hands"
                className="w-full h-full max-w-full max-h-full block drop-shadow-[0_10px_28px_rgba(0,0,0,0.85)]"
              >
                <image
                  href={POP_MAN_GYM_COMIC_URL}
                  x="0"
                  y="0"
                  width="1080"
                  height="2340"
                  preserveAspectRatio="none"
                />
              </svg>
            ) : isRushTwins ? (
              <img
                src={RUSH_TWINS_INTRO_COMIC_URL}
                alt="The Rush Twins standing outside Club Sweet Science declaring: This trash thinks he can beat the boss! He's not getting in."
                className="w-full h-full max-w-full max-h-full object-contain block drop-shadow-[0_10px_28px_rgba(0,0,0,0.85)]"
              />
            ) : isSweetScience ? (
              <img
                src={SWEET_SCIENCE_GYM_INTRO_COMIC_URL}
                alt="Sweet Science and Under Dog facing off inside Sweet Science Boxing Gym as Sweet Science asks: Ready to dance, Underdog!"
                className="w-full h-full max-w-full max-h-full object-contain block drop-shadow-[0_10px_28px_rgba(0,0,0,0.85)]"
              />
            ) : isClownBoxer ? (
              <img
                src={CLOWN_BOXER_INTRO_COMIC_URL}
                alt="Clown Boxer pedaling a tricycle outside Midway Carnival laughing HA HA HA! as Under Dog raises his taped fists"
                className="w-full h-full max-w-full max-h-full object-contain block drop-shadow-[0_10px_28px_rgba(0,0,0,0.85)]"
              />
            ) : isGreatest ? (
              <img
                src={GREATEST_INTRO_COMIC_URL}
                alt="The Greatest and Under Dog facing off in the Coliseum ring as The Greatest declares: So you wanted my time. Now you got it, Underdog. And you know what time it is now. It's time for you to get beat like a dog... BY... THE... GREATEST!!!"
                className="w-full h-full max-w-full max-h-full object-contain block drop-shadow-[0_10px_28px_rgba(0,0,0,0.85)]"
              />
            ) : isSubwayExit ? (
              <svg
                viewBox="24 0 964 464"
                preserveAspectRatio="xMidYMid meet"
                role="img"
                aria-label="Under Dog stepping out of the subway train doors with taped fists up as three street brawlers wait on the platform"
                className="w-full h-auto max-h-[76dvh] block drop-shadow-[0_10px_28px_rgba(0,0,0,0.85)]"
              >
                <image
                  href={SUBWAY_STATION_EXIT_COMIC_URL}
                  x="0"
                  y="0"
                  width="988"
                  height="466"
                  preserveAspectRatio="none"
                />
              </svg>
            ) : isSubwayStairs ? (
              <img
                src={SUBWAY_STAIRS_AMBUSH_COMIC_URL}
                alt="Under Dog walking past the subway turnstiles as a crew of street fighters blocks the exit stairs leading up to the street"
                className="w-full h-full max-w-full max-h-full object-contain block drop-shadow-[0_10px_28px_rgba(0,0,0,0.85)]"
              />
            ) : isChampTower ? (
              <svg
                viewBox="12 12 922 1640"
                preserveAspectRatio="xMidYMid meet"
                role="img"
                aria-label="Under Dog standing outside at sunset looking up at The Champ's golden skyscraper entrance as crowds watch behind barricades"
                className="w-full h-full max-w-full max-h-full block drop-shadow-[0_10px_28px_rgba(0,0,0,0.85)]"
              >
                <image
                  href={CHAMP_TOWER_ENTRANCE_COMIC_URL}
                  x="0"
                  y="0"
                  width="946"
                  height="1664"
                  preserveAspectRatio="none"
                />
              </svg>
            ) : isWhiteTiger ? (
              <img
                src={WHITE_TIGER_INTRO_COMIC_URL}
                alt="The Champ sitting on his golden throne with his White Tiger beside him telling Under Dog: I really was looking forward to fighting you, but my tiger is hungry."
                className="w-full h-full max-w-full max-h-full object-contain block drop-shadow-[0_10px_28px_rgba(0,0,0,0.85)]"
              />
            ) : isChampPenthouse ? (
              <img
                src={CHAMP_PENTHOUSE_COMIC_URL}
                alt="The Champ and Under Dog facing off in the rooftop boxing ring with news helicopters overhead as The Champ says: Look, UnderDog... the whole world wants to see me knock you out. So I, The Champ, will honor you by beating you like the old dog that you are!"
                className="w-full h-full max-w-full max-h-full object-contain block drop-shadow-[0_10px_28px_rgba(0,0,0,0.85)]"
              />
            ) : isGypsy ? (
              <svg
                viewBox="0 209 1080 1922"
                preserveAspectRatio="xMidYMid meet"
                role="img"
                aria-label="Gypsy King inside the carnival boxing ring declaring: This is it! This is the one that knocks you out!"
                className="w-full h-full max-w-full max-h-full block drop-shadow-[0_10px_28px_rgba(0,0,0,0.85)]"
              >
                <image
                  href={GYPSY_KING_COMIC_URL}
                  x="0"
                  y="0"
                  width="1080"
                  height="2340"
                  preserveAspectRatio="none"
                />
              </svg>
            ) : (
              <svg
                viewBox="0 433 1080 1344"
                preserveAspectRatio="xMidYMid meet"
                role="img"
                aria-label="Big G grilling in his backyard confronting Under Dog before stepping into the backyard boxing ring"
                className="w-full h-full max-w-full max-h-full block drop-shadow-[0_10px_28px_rgba(0,0,0,0.85)]"
              >
                <rect x="0" y="433" width="1080" height="1344" fill="#ffffff" />
                <image
                  href={BIG_G_BACKYARD_COMIC_URL}
                  x="0"
                  y="0"
                  width="1080"
                  height="2340"
                  preserveAspectRatio="none"
                />
              </svg>
            )}
          </div>

          {/* Action Bar with START FIGHT button */}
          <div className="shrink-0 px-3.5 py-2.5 sm:px-5 sm:py-3 bg-[#0e1322] border-t-2 border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <div className="min-w-0">
              <div className="font-pixel text-[10px] sm:text-xs text-amber-400 tracking-wide">
                {isSmoke
                  ? "SMOKE'S BOXING GYM · LEVEL 1"
                  : isStoneHands
                  ? 'STONE HANDS GYM · LEVEL 2'
                  : isGhost
                  ? "GHOST · OUTSIDE HITMAN'S GYM · LEVEL 3"
                  : isHitman
                  ? "HITMAN'S BOXING GYM · LEVEL 3"
                  : isDragon
                  ? 'DRAGON · OUTSIDE POP-MAN GYM · LEVEL 4'
                  : isPopMan
                  ? 'POP-MAN GYM · LEVEL 4'
                  : isRushTwins
                  ? 'THE RUSH TWINS · CLUB SWEET SCIENCE · LEVEL 5'
                  : isSweetScience
                  ? 'SWEET SCIENCE GYM · LEVEL 5'
                  : isClownBoxer
                  ? 'CLOWN BOXER · MIDWAY CARNIVAL · LEVEL 6'
                  : isGypsy
                  ? 'GYPSY KING · LEVEL 6 CARNIVAL'
                  : isGreatest
                  ? 'THE GREATEST · LEVEL 8 COLISEUM'
                  : isSubwayExit
                  ? 'LEVEL 9 · SUBWAY STATION PLATFORM'
                  : isSubwayStairs
                  ? 'LEVEL 9 · SUBWAY EXIT STEPS'
                  : isChampTower
                  ? "LEVEL 9 · THE CHAMP'S TOWER"
                  : isWhiteTiger
                  ? "WHITE TIGER · CHAMP'S PENTHOUSE"
                  : isChampPenthouse
                  ? 'THE CHAMP · ROOFTOP RING · FINAL BOSS'
                  : "BIG G'S BACKYARD · LEVEL 7"}
              </div>
              <p className="font-arcade text-xs sm:text-sm font-bold text-slate-200 mt-0.5 leading-snug">
                {isSmoke ||
                isStoneHands ||
                isGhost ||
                isHitman ||
                isDragon ||
                isPopMan ||
                isRushTwins ||
                isSweetScience ||
                isClownBoxer ||
                isGypsy ||
                isGreatest ||
                isWhiteTiger ||
                isChampPenthouse
                  ? `"${cutscene.caption}"`
                  : cutscene.caption}
              </p>
            </div>
            <button
              type="button"
              onClick={handleFadeOutAdvance}
              disabled={fadePhase !== 'visible'}
              className="w-full sm:w-auto min-h-[44px] sm:min-h-[48px] px-6 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 active:scale-[0.98] disabled:opacity-60 text-slate-950 font-pixel text-xs sm:text-sm tracking-wide cursor-pointer focus-visible:outline-2 focus-visible:outline-white whitespace-nowrap shadow-lg shadow-amber-500/25 transition-transform"
            >
              {isChampTower ? 'NEXT' : 'START FIGHT'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  const isGreatestShot = cutscene.step === 2;

  return (
    <div
      className={`fixed inset-0 z-50 bg-black flex items-center justify-center p-3 sm:p-6 transition-opacity duration-500 ease-out ${
        fadePhase === 'entering' ? 'opacity-0' : 'opacity-100'
      }`}
      role="dialog"
      aria-modal="true"
      aria-label={`${cutscene.speaker} cutscene`}
    >
      <div
        className={`w-full max-w-2xl bg-[#0c0f1a] border-2 border-amber-400 rounded-lg overflow-hidden shadow-2xl transition-opacity duration-500 ease-out ${
          fadePhase === 'visible' ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {/* Dramatic 16:9 Close-Up Shot Frame */}
        <div
          onClick={handleFadeOutAdvance}
          className="relative w-full aspect-video bg-black overflow-hidden cursor-pointer border-b-2 border-slate-800"
        >
          {isGreatestShot ? (
            <>
              {/* Golden-dusk Louisville Street Boxing Ring Backdrop */}
              <img
                src={stage7LouisvilleUrl}
                alt="Louisville Square street at golden dusk"
                className="w-full h-full object-cover object-center scale-110 brightness-[0.62] contrast-110"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/30 to-amber-950/30" />

              {/* Background Blue & Yellow Coliseum ring ropes */}
              <div className="pointer-events-none absolute inset-x-0 top-[24%] h-1.5 bg-blue-600/85 border-y border-black" />
              <div className="pointer-events-none absolute inset-x-0 top-[44%] h-1.5 bg-yellow-400/90 border-y border-black" />
              <div className="pointer-events-none absolute inset-x-0 top-[64%] h-1.5 bg-blue-600/85 border-y border-black" />

              {/* Extreme Close-Up Shot of The Greatest */}
              <div className="pointer-events-none absolute inset-0 flex items-end justify-center overflow-hidden">
                <img
                  src={GREATEST_CLOSEUP_URL}
                  alt="Close-up shot of The Greatest in the Coliseum boxing ring"
                  className="pixelated h-[108%] w-auto object-contain object-top translate-y-2 drop-shadow-[0_10px_22px_rgba(0,0,0,0.95)]"
                />
              </div>

              {/* Foreground close-up Blue & Yellow ring ropes framing the shot */}
              <div className="pointer-events-none absolute -left-8 -right-8 top-[12%] h-2.5 bg-blue-600 border-y-2 border-black -rotate-2 opacity-90 shadow-md" />
              <div className="pointer-events-none absolute -left-8 -right-8 bottom-[10%] h-2.5 bg-yellow-400 border-y-2 border-black rotate-1 opacity-90 shadow-md" />
            </>
          ) : (
            <img
              key={cutscene.step}
              src={cutsceneRingEntryUrl}
              alt="Close-up shot of Under Dog climbing through the Coliseum boxing ring ropes"
              className="w-full h-full object-cover object-center scale-[1.02] transition-transform duration-700 motion-reduce:transition-none motion-reduce:scale-100"
            />
          )}

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-slate-950/35" />

          <div className="pointer-events-none absolute top-3 left-3 sm:top-4 sm:left-4">
            <span className="font-arcade text-xs sm:text-sm font-bold tracking-wide text-amber-300 drop-shadow-[0_2px_2px_rgba(0,0,0,0.95)]">
              Open-Top Coliseum · Championship Ring
            </span>
          </div>
        </div>

        {/* Arcade Dialogue & Action Controls */}
        <div className="p-4 sm:p-5 bg-[#0e1322] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="min-w-0 flex-1">
            <div
              className={`font-pixel text-xs sm:text-sm tracking-wide mb-1.5 ${
                isGreatestShot ? 'text-amber-400' : 'text-sky-400'
              }`}
            >
              {cutscene.speaker}
            </div>
            <p className="font-arcade text-base sm:text-lg font-bold text-white leading-snug">
              {isGreatestShot ? `"${cutscene.caption}"` : cutscene.caption}
            </p>
          </div>

          <div className="flex items-center justify-end gap-2.5 shrink-0">
            {!isGreatestShot ? (
              <button
                type="button"
                onClick={handleFadeOutSkip}
                disabled={fadePhase !== 'visible'}
                className="min-h-[44px] px-4 py-2 rounded bg-slate-800 hover:bg-slate-700 disabled:opacity-60 text-slate-200 font-arcade text-sm font-bold cursor-pointer focus-visible:outline-2 focus-visible:outline-amber-400"
              >
                Skip
              </button>
            ) : null}
            <button
              type="button"
              onClick={handleFadeOutAdvance}
              disabled={fadePhase !== 'visible'}
              className="min-h-[44px] px-5 py-2 rounded bg-amber-500 hover:bg-amber-400 disabled:opacity-60 text-slate-950 font-pixel text-xs cursor-pointer focus-visible:outline-2 focus-visible:outline-white whitespace-nowrap"
            >
              {isGreatestShot ? 'FIGHT!' : 'NEXT >'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
