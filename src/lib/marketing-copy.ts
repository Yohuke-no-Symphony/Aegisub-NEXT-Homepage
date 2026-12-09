import type { Locale, Product } from './site';

interface Feature {
  title: string;
  description: string;
}

export const homeFeatures = ['styling', 'mcp', 'timing', 'onnx'] as const;

export interface McpDemoCopy {
  label: string;
  replay: string;
  assistant: string;
  prompt: string;
  response: string;
  screenshotAlt: string;
}

interface EditionCopy {
  name: string;
  description: string;
  platforms: string;
  download: string;
  guide: string;
}

interface MarketingCopy {
  headline: string;
  introduction: string;
  comparison: {
    label: string;
    light: string;
    dark: string;
    desktopAlt: string;
    mobileAlt: string;
    mobileIconAlt: string;
  };
  featuresTitle: string;
  features: Record<(typeof homeFeatures)[number], Feature>;
  styleScreenshotAlt: string;
  effectScreenshotAlt: string;
  mcpDemo: McpDemoCopy;
  demosTitle: string;
  demoIntroduction: string;
  modelTraining: {
    title: string;
    recordings: string;
    intervals: string;
    coverage: string;
    hours: string;
    source: string;
  };
  playDemo: string;
  demos: Record<Product, Feature>;
  editionsTitle: string;
  editions: Record<Product, EditionCopy>;
}

export const marketingCopy: Record<Locale, MarketingCopy> = {
  'zh-cn': {
    headline: '现代字幕工作台',
    introduction: '多轨字幕编辑、波形打轴、自定义字幕样式和关键帧特效。桌面版支持 ONNX 离线智能吸附，也可通过本地 MCP 连接助手，在工程里转写和翻译对白。',
    comparison: {
      label: '拖动比较浅色和深色主题',
      light: '浅色',
      dark: '深色',
      desktopAlt: 'AegiNext 桌面工作台，浅色和深色界面使用同样的面板布局',
      mobileAlt: 'AegiNext 移动版工作台',
      mobileIconAlt: 'AegiNext 移动版图标',
    },
    featuresTitle: '编辑字幕',
    features: {
      timing: {
        title: '多轨编辑和波形打轴',
        description: '把原文和译文放在不同轨道，参考波形和语谱图调整每行字幕的起止时间。',
      },
      styling: {
        title: '字幕样式和特效',
        description: '调整字体、描边和阴影，给字幕加关键帧、卡拉 OK 或蒙版。可导入和导出 Aegisub 的 ASS 字幕，也支持 SRT 和 LRC。',
      },
      mcp: {
        title: '桌面版的本地 MCP',
        description: '已连接的助手可以在打开的工程里转写或翻译对白，把结果写回字幕轨，再截取预览帧检查排版。',
      },
      onnx: {
        title: 'ONNX 智能吸附',
        description: 'Koumori 在设备上分析音频。拖动字幕片段或边缘时，可以吸附到模型预测的人声起止点。',
      },
    },
    styleScreenshotAlt: '《被搭讪了》工程的 iPad 字幕样式面板，显示字体、字号、填充和描边设置',
    effectScreenshotAlt: '《被搭讪了》工程的桌面特效面板，显示字幕位置、缩放和旋转的关键帧控件',
    mcpDemo: {
      label: '对话示例',
      replay: '重播',
      assistant: '助手',
      prompt: '把《被搭讪了》第 6 句译成中文，放到单独的轨道，沿用原来的时间码。',
      response: '已把「なんか抑えきれなくて」译为「就是忍不住嘛」，写入中文轨。起止时间沿用日文轨的 00:17.140–00:20.040。',
      screenshotAlt: '《被搭讪了》的时间线，日文原句和中文译文在两条字幕轨上对齐',
    },
    demosTitle: 'ONNX 智能吸附',
    demoIntroduction: 'Koumori 在本地以 10 毫秒为步长提取音频特征，预测人声的起止点。把字幕边缘拖到对应预测点附近，就会自动吸附。',
    modelTraining: {
      title: '训练数据',
      recordings: '训练切片',
      intervals: '人工校对的字幕区间',
      coverage: '已校对的音频覆盖时长',
      hours: '小时',
      source: '查看训练数据来源',
    },
    playDemo: '播放演示',
    demos: {
      desktop: {
        title: 'Koumori 智能吸附',
        description: '在语谱图上拖动一段字幕的边缘，观察它怎样吸附到预测的起点或终点。',
      },
      mobile: {
        title: '移动工作台',
        description: '用触控调整字幕时间，在预览中查看结果。',
      },
    },
    editionsTitle: '桌面版和移动版',
    editions: {
      desktop: {
        name: 'AegiNext 桌面版',
        description: '按自己的习惯摆放面板、设置快捷键。做好后可以保存字幕文件、烧录字幕，或把可开关的字幕封装进视频。',
        platforms: 'Windows · macOS',
        download: '下载桌面版',
        guide: '桌面版快速开始',
      },
      mobile: {
        name: 'AegiNext 移动版',
        description: '在手机或平板上用手势打轴。把 .aeginext 工程和关联素材带到设备上，就能继续改字幕和样式。',
        platforms: 'iOS / iPadOS 26+ · Android 14+（ARM64）',
        download: '获取移动版',
        guide: '移动版快速开始',
      },
    },
  },
  ja: {
    headline: 'モダンな字幕制作ツール',
    introduction: 'マルチトラック編集、波形でのタイミング調整、字幕スタイルのカスタマイズ、キーフレームエフェクトに対応。デスクトップ版では ONNX のスナップをオフラインで使えます。ローカル MCP でアシスタントをつなぐと、編集中のプロジェクトでセリフの文字起こしや翻訳もできます。',
    comparison: {
      label: 'ドラッグしてライトテーマとダークテーマを比較',
      light: 'ライト',
      dark: 'ダーク',
      desktopAlt: 'ライトテーマとダークテーマで同じレイアウトの AegiNext デスクトップ作業画面',
      mobileAlt: 'AegiNext モバイル版の作業画面',
      mobileIconAlt: 'AegiNext モバイル版のアプリアイコン',
    },
    featuresTitle: '字幕編集の機能',
    features: {
      timing: {
        title: 'マルチトラックと波形表示',
        description: '原文と訳文を別々のトラックに置き、波形やスペクトログラムを見ながら字幕の開始と終了を合わせられます。',
      },
      styling: {
        title: '字幕のスタイルとエフェクト',
        description: 'フォントや縁取り、影を調整し、キーフレーム、カラオケ効果、マスクを使えます。Aegisub の ASS 字幕や SRT、LRC の読み込みと書き出しにも対応しています。',
      },
      mcp: {
        title: 'デスクトップ版のローカル MCP',
        description: '接続したアシスタントは、開いているプロジェクトで文字起こしや翻訳を行えます。結果を字幕トラックに入れ、プレビュー画像で配置を確認できます。',
      },
      onnx: {
        title: 'ONNX によるスマートスナップ',
        description: 'Koumori が端末上で音声を解析します。字幕を動かしたり長さを変えたりするときに、話し始めと話し終わりの候補へスナップできます。',
      },
    },
    styleScreenshotAlt: 'iPad で開いた『被搭讪了』の字幕スタイルパネル。フォント、文字サイズ、塗り、縁取りを表示',
    effectScreenshotAlt: 'デスクトップ版で開いた『被搭讪了』のエフェクトパネル。位置、拡大率、回転のキーフレームを設定',
    mcpDemo: {
      label: '会話の例',
      replay: 'もう一度再生',
      assistant: 'アシスタント',
      prompt: '『被搭讪了』の6行目を中国語に訳して、別のトラックに入れて。タイミングはそのままで。',
      response: '「なんか抑えきれなくて」を「就是忍不住嘛」と訳し、中国語トラックに追加しました。時間は元の字幕と同じ 00:17.140–00:20.040 です。',
      screenshotAlt: '『被搭讪了』のタイムラインで、日本語と中国語の字幕が別のトラックでそろっている',
    },
    demosTitle: 'ONNX によるスマートスナップ',
    demoIntroduction: 'Koumori は端末上で 10 ミリ秒間隔の音響特徴量を抽出し、話し始めと話し終わりの位置を予測します。字幕の端を対応する予測位置に近づけると、そこにスナップします。',
    modelTraining: {
      title: '学習データ',
      recordings: '学習用クリップ',
      intervals: '人の手で確認した字幕区間',
      coverage: '確認済みの音声の長さ',
      hours: '時間',
      source: '学習データの出典',
    },
    playDemo: 'デモを再生',
    demos: {
      desktop: {
        title: 'Koumori のスマートスナップ',
        description: 'スペクトログラム上で字幕の端をドラッグして、予測された開始や終了位置にスナップさせます。',
      },
      mobile: {
        title: 'モバイル版の作業画面',
        description: 'タッチ操作で字幕のタイミングを調整し、動画で確認します。',
      },
    },
    editionsTitle: 'デスクトップ版とモバイル版',
    editions: {
      desktop: {
        name: 'AegiNext デスクトップ版',
        description: '作業に合わせてパネルやショートカットを設定。字幕ファイルの書き出し、動画への焼き込み、表示を切り替えられる字幕の格納ができます。',
        platforms: 'Windows · macOS',
        download: 'デスクトップ版をダウンロード',
        guide: 'デスクトップ版の使い方',
      },
      mobile: {
        name: 'AegiNext モバイル版',
        description: 'スマホやタブレットで、タッチ操作で字幕のタイミングを調整できます。.aeginext プロジェクトと素材を移して、パソコンでの作業の続きを編集できます。',
        platforms: 'iOS / iPadOS 26 以降 · Android 14 以降（ARM64）',
        download: 'モバイル版を入手',
        guide: 'モバイル版の使い方',
      },
    },
  },
  en: {
    headline: 'A modern subtitle workbench',
    introduction: 'Multitrack editing, waveform timing, custom subtitle styles, and keyframe effects. The desktop app offers offline ONNX smart snapping and a local MCP server that lets assistants transcribe and translate dialogue in your project.',
    comparison: {
      label: 'Drag to compare light and dark themes',
      light: 'Light',
      dark: 'Dark',
      desktopAlt: 'The same AegiNext desktop workspace in light and dark themes',
      mobileAlt: 'AegiNext mobile workspace',
      mobileIconAlt: 'AegiNext Mobile app icon',
    },
    featuresTitle: 'Subtitle editing',
    features: {
      timing: {
        title: 'Multitrack editing and waveform timing',
        description: 'Keep the original and translated text on separate tracks, then use the waveform or spectrogram to set when each line starts and ends.',
      },
      styling: {
        title: 'Subtitle styles and effects',
        description: 'Adjust fonts, outlines, and shadows, or animate subtitles with keyframes, karaoke timing, and masks. Import and export Aegisub-compatible ASS, SRT, and LRC.',
      },
      mcp: {
        title: 'Local MCP on desktop',
        description: 'Connect an assistant to transcribe or translate dialogue in an open project, put the result on a subtitle track, and capture preview frames to check the layout.',
      },
      onnx: {
        title: 'ONNX smart snapping',
        description: 'Koumori analyzes the audio on your device. Move a clip or drag its edges to snap to a predicted speech boundary.',
      },
    },
    styleScreenshotAlt: 'Subtitle styles in the 被搭讪了 iPad project, showing font, size, fill, and outline controls',
    effectScreenshotAlt: 'Effects panel for the 被搭讪了 desktop project, with position, scale, and rotation keyframe controls',
    mcpDemo: {
      label: 'Example conversation',
      replay: 'Replay',
      assistant: 'Assistant',
      prompt: 'Translate line 6 of “被搭讪了” into Chinese. Put it on a separate track and keep the original timing.',
      response: 'I added “就是忍不住嘛” as the translation of “なんか抑えきれなくて” on the Chinese track and kept the original timing, 00:17.140–00:20.040.',
      screenshotAlt: 'Timeline from 被搭讪了 showing the Japanese line and its Chinese translation aligned on separate tracks',
    },
    demosTitle: 'ONNX smart snapping',
    demoIntroduction: 'Koumori extracts audio features locally in 10 ms steps to predict where speech starts and ends. Drag a subtitle edge near the matching point to snap it into place.',
    modelTraining: {
      title: 'Training data',
      recordings: 'Training clips',
      intervals: 'Manually reviewed subtitle intervals',
      coverage: 'Reviewed audio coverage',
      hours: 'hours',
      source: 'Training data source',
    },
    playDemo: 'Play demo',
    demos: {
      desktop: {
        title: 'Koumori smart snapping',
        description: 'Drag a subtitle edge on the spectrogram to snap to the predicted start or end of a line of speech.',
      },
      mobile: {
        title: 'Mobile workspace',
        description: 'Adjust subtitle timings with touch and check the result in the video preview.',
      },
    },
    editionsTitle: 'Desktop and mobile',
    editions: {
      desktop: {
        name: 'AegiNext Desktop',
        description: 'Arrange the panels and set shortcuts the way you like. Save a subtitle file or export video with burned-in or switchable subtitles.',
        platforms: 'Windows · macOS',
        download: 'Download for desktop',
        guide: 'Desktop quick start',
      },
      mobile: {
        name: 'AegiNext Mobile',
        description: 'Time subtitles by touch on a phone or tablet. Bring an .aeginext project and its media along to pick up where you left off.',
        platforms: 'iOS / iPadOS 26+ · Android 14+ (ARM64)',
        download: 'Get the mobile app',
        guide: 'Mobile quick start',
      },
    },
  },
};
