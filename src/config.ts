import {
  assertWallpaperDefinition,
  createDialogueLineResolver,
  defineWallpaper,
} from "ba-memorial-lobby-wallpaper-runtime";

export type VoiceLocale = "ja" | "zh-cn" | "ko";
export type SubtitleLocale = "zh-cn" | "ja" | "ko" | "en";

// ---------------------------------------------------------------------------
// Project identity.
//
// This file is the single source of truth for character-specific content.
// Replace every placeholder value with the actual character data before
// building a wallpaper from this template. See docs/CREATING-A-PROJECT.md.
// ---------------------------------------------------------------------------
export const PROJECT = {
  id: "blue-archive-mutsuki-newyear",
  slug: "mutsuki-newyear",
  title: "Mutsuki (New Year)",
  editionLabel: `PUBLIC EDITION · ${__WALLPAPER_VERSION__}`,
} as const;

export const VOICE_LOCALES: readonly VoiceLocale[] = ["zh-cn","ja","ko"];
export const SUBTITLE_LOCALES: readonly SubtitleLocale[] = ["zh-cn","ja","ko","en"];

export const BGM = {
  title: "Daily Routine 247",
  path: `./assets/${PROJECT.slug}/bgm/my-character-bgm.flac`,
} as const;

export interface DialogueLine {
  id: string;
  text: Record<SubtitleLocale, string>;
}

export interface DialogueDefinition {
  index: number;
  motionAnimation: string;
  attachmentAnimation: string;
  duration: number;
  lines: readonly DialogueLine[];
}

// Replace the placeholder model/animation/bone values below with values
// obtained from `npm run inspect:spine` after placing the real model in
// local-assets/original/model/.
export const MODEL = {
  binary: `./assets/${PROJECT.slug}/model/my-character.skel`,
  atlases: {
    "2k": `./assets/${PROJECT.slug}/model/my-character.atlas`,
    "4k": `./assets/${PROJECT.slug}/model-4k/my-character.atlas`,
    "8k": `./assets/${PROJECT.slug}/model-8k/my-character.atlas`,
  },
  spineVersion: "4.2.33",
  introAnimation: "Start_Idle_01",
  idleAnimation: "Idle_01",
  designViewport: {
    width: 2560,
    height: 1600,
    centerX: 0,
    centerY: 900,
  },
  tracks: {
    base: 0,
    motion: 1,
    attachment: 2,
  },
  interaction: {
    eyeBone: "Touch_Eye",
    headControlBone: "Touch_Point",
    headAnchorBone: "Touch_Point_Key",
    lookAnimation: "Look_01_M",
    lookEndMotionAnimation: "LookEnd_01_M",
    lookEndAttachmentAnimation: "LookEnd_01_A",
    patMotionAnimation: "Pat_01_M",
    patAttachmentAnimation: "Pat_01_A",
    patEndMotionAnimation: "PatEnd_01_M",
    patEndAttachmentAnimation: "PatEnd_01_A",
    headRadius: { x: 270, y: 230 },
    bodyFromHead: { x: -70, y: -610, radiusX: 620, radiusY: 900 },
    eyeClamp: { x: 112.5, y: 200 },
    patClamp: 34,
    dragThresholdPixels: 9,
    cooldownSeconds: 0.55,
    dialogueGraceSeconds: 0.75,
  },
} as const;

// Example dialogue placeholders. Replace the ids with the real event ids used
// by the voice files and fill in the localized subtitle text.
export const DIALOGUES: readonly DialogueDefinition[] = [
  {
    "index": 1,
    "motionAnimation": "Talk_01_M",
    "attachmentAnimation": "Talk_01_A",
    "duration": 6.6666669845581055,
    "lines": [
      {
        "id": "mutsukinewyear_memoriallobby_1",
        "text": {
          "zh-cn": "啊哈~不好意思，我赢了~老师！",
          "ja": "あはっ、ざ～んねん！\n私の勝ちだよ、先生！",
          "ko": "아핫~ 아쉽게 되었네,\n내 승리야~ 선생님!",
          "en": "Oh, what a shame. I win, Sensei!"
        }
      }
    ]
  },
  {
    "index": 2,
    "motionAnimation": "Talk_02_M",
    "attachmentAnimation": "Talk_02_A",
    "duration": 14.333333969116211,
    "lines": [
      {
        "id": "mutsukinewyear_memoriallobby_2_1",
        "text": {
          "zh-cn": "呼呼呼，虽然你拼命挣扎到了最后，精神可嘉……",
          "ja": "くふふっ、\nここまでの健闘は\n認めてあげるけど～……",
          "ko": "쿠후훗, 마지막까지\n필사적이었던 건\n칭찬해주겠지만….",
          "en": "Heh heh heh. I admit you put up a good fight..."
        }
      },
      {
        "id": "mutsukinewyear_memoriallobby_2_2",
        "text": {
          "zh-cn": "但胜负的世界是残酷的，我也没有办法呀，呼呼♪",
          "ja": "勝負の世界は厳しいものだから、\n仕方ないよね？くふっ♪",
          "ko": "승부의 세계란\n냉정한 법이니까.\n어쩔 수 없지? 쿠훗♪",
          "en": "...but defeat is bitter pill to swallow no matter what. Now take your medicine. Heehee! ♪"
        }
      }
    ]
  },
  {
    "index": 3,
    "motionAnimation": "Talk_03_M",
    "attachmentAnimation": "Talk_03_A",
    "duration": 15.333333969116211,
    "lines": [
      {
        "id": "mutsukinewyear_memoriallobby_3_1",
        "text": {
          "zh-cn": "好了，要在脸上画什么呢~？你喜欢圈圈？叉叉？还是别的什么呢？",
          "ja": "さーて、\n何を描いちゃおっかなぁ？\nマル？バツ？\nそれとも他のが良い？",
          "ko": "자, 뭘 그려볼까나~?\n동그라미? 가위?\n아니면 다른 게 좋아?",
          "en": "So, what should I draw? A circle? An X? Or do you have a better idea?"
        }
      },
      {
        "id": "mutsukinewyear_memoriallobby_3_2",
        "text": {
          "zh-cn": "现在不管老师说什么，我都听噢！",
          "ja": "今なら先生の言うこと、\n何でも聞いてあげるよ？",
          "ko": "지금이라면 선생님의 취향,\n뭐든지 맞춰줄 수 있다고?",
          "en": "Now's your chance, Sensei. I'll take any request."
        }
      }
    ]
  },
  {
    "index": 4,
    "motionAnimation": "Talk_04_M",
    "attachmentAnimation": "Talk_04_A",
    "duration": 13.333333969116211,
    "lines": [
      {
        "id": "mutsukinewyear_memoriallobby_4_1",
        "text": {
          "zh-cn": "啊，不过我改主意了。画得太普通了有点没意思……",
          "ja": "あっ、でも気が変わっちゃった。\n普通の記号だと\nちょっと寂しいし……",
          "ko": "앗, 그치만 생각이 바뀌었어.\n평범한 걸로는 살짝\n부족하니까…….",
          "en": "Actually, I change my mind. Something that easy won't do..."
        }
      },
      {
        "id": "mutsukinewyear_memoriallobby_4_2",
        "text": {
          "zh-cn": "干脆就给老师画个大花脸吧！",
          "ja": "お顔全体に、\nくまなく塗ってあげるねっ！",
          "ko": "이대로 얼굴에\n잔뜩 칠해버려야지!",
          "en": "Instead, I'll draw all over your face! Every bit of it!"
        }
      }
    ]
  }
] as const;

export function voicePath(eventId: string, locale: VoiceLocale): string {
  return `./assets/${PROJECT.slug}/audio/${locale}/${eventId.toLowerCase()}.ogg`;
}

export const WALLPAPER_DEFINITION = defineWallpaper({
  schemaVersion: 1,
  id: PROJECT.id,
  model: {
    binary: MODEL.binary,
    atlases: MODEL.atlases,
    spineVersion: MODEL.spineVersion,
    designViewport: MODEL.designViewport,
  },
  animations: {
    intro: MODEL.introAnimation,
    idle: MODEL.idleAnimation,
    tracks: MODEL.tracks,
  },
  interactions: {
    eyeBone: MODEL.interaction.eyeBone,
    headControlBone: MODEL.interaction.headControlBone,
    headAnchorBone: MODEL.interaction.headAnchorBone,
    look: {
      animation: MODEL.interaction.lookAnimation,
      endMotionAnimation: MODEL.interaction.lookEndMotionAnimation,
      endAttachmentAnimation: MODEL.interaction.lookEndAttachmentAnimation,
    },
    pat: {
      motionAnimation: MODEL.interaction.patMotionAnimation,
      attachmentAnimation: MODEL.interaction.patAttachmentAnimation,
      endMotionAnimation: MODEL.interaction.patEndMotionAnimation,
      endAttachmentAnimation: MODEL.interaction.patEndAttachmentAnimation,
    },
    headRadius: MODEL.interaction.headRadius,
    bodyFromHead: MODEL.interaction.bodyFromHead,
    eyeClamp: MODEL.interaction.eyeClamp,
    patClamp: MODEL.interaction.patClamp,
    dragThresholdPixels: MODEL.interaction.dragThresholdPixels,
    cooldownSeconds: MODEL.interaction.cooldownSeconds,
    dialogueGraceSeconds: MODEL.interaction.dialogueGraceSeconds,
  },
  dialogues: DIALOGUES.map((dialogue) => ({
    index: dialogue.index,
    motionAnimation: dialogue.motionAnimation,
    attachmentAnimation: dialogue.attachmentAnimation,
    durationSeconds: dialogue.duration,
    lines: dialogue.lines,
  })),
  audio: {
    bgm: BGM,
    voicePath,
    voiceLocales: VOICE_LOCALES,
    subtitleLocales: SUBTITLE_LOCALES,
  },
});

assertWallpaperDefinition(WALLPAPER_DEFINITION);

export const findDialogueLine = createDialogueLineResolver(
  WALLPAPER_DEFINITION.dialogues,
);
