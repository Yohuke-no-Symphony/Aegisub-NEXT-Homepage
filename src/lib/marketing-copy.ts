import type { Locale, Product } from './site';

export interface Feature {
  title: string;
  description: string;
}

export interface HomeFeatureCopy extends Feature {
  highlights?: readonly Feature[];
}

export interface DemoControlsCopy {
  replay: string;
}

export interface McpDemoCopy {
  label: string;
  thinking: string;
  calling: string;
  checked: string;
  prompt: string;
  response: string;
  screenshotAlt: string;
  actions: [string, string, string, string, string];
}

export interface TimelineDemoCopy {
  timeline: string;
  waveform: string;
  spectrum: string;
  translation: string;
  original: string;
  timingDescription: string;
  snapDescription: string;
}

export interface StyleDemoCopy {
  preview: string;
  effects: string;
  playhead: string;
  scope: string;
  whole: string;
  state: string;
  normal: string;
  transform: string;
  position: string;
  scale: string;
  typography: string;
  fill: string;
  color: string;
  outline: string;
  timeline: string;
  track: string;
  scriptClip: string;
  description: string;
}

export interface StyleDefinitionDemoCopy {
  duplicate: string;
  presetLabel: string;
  copySuffix: string;
  library: string;
  preview: string;
  typography: string;
  size: string;
  lineHeight: string;
  outline: string;
  save: string;
  fill: string;
  anchor: string;
  referenceResolution: string;
  referenceWidth: string;
  referenceHeight: string;
  automaticPosition: string;
  matchDimensions: string;
  matchWidth: string;
  matchHeight: string;
  trackStyle: string;
  trackStylePrompt: string;
  trackCommands: {
    add: string;
    rename: string;
    delete: string;
    moveUp: string;
    moveDown: string;
    collapse: string;
    hide: string;
    autoApply: string;
  };
  trackStyleMessage: string;
  trackCancel: string;
  updateExisting: string;
  futureOnly: string;
  description: string;
}

export interface EffectLibraryDemoCopy {
  title: string;
  exportLibrary: string;
  importPreview: string;
  styles: string;
  effects: string;
  chooseFiles: string;
  independentFormat: string;
  format: string;
  packageFormat: string;
  withoutFonts: string;
  exportSelected: string;
  conflict: string;
  newItem: string;
  replace: string;
  importItem: string;
  skip: string;
  confirmImport: string;
  exported: string;
  imported: string;
  description: string;
}

export interface KaraokeDemoCopy {
  title: string;
  axis: string;
  preview: string;
  split: string;
  merge: string;
  description: string;
}

export interface LivePreviewDemoCopy {
  title: string;
  lowest: string;
  smooth: string;
  standard: string;
  high: string;
  timeline: string;
  description: string;
}

export interface VideoExportDemoCopy {
  title: string;
  method: string;
  burnIn: string;
  subtitleMux: string;
  audioExport: string;
  auto: string;
  codec: string;
  container: string;
  hardware: string;
  speed: string;
  speeds: readonly string[];
  rateControl: string;
  vbr: string;
  cbr: string;
  bitrate: string;
  cancel: string;
  encoding: string;
  complete: string;
  description: string;
}

export interface DslDemoCopy {
  library: string;
  scripts: string;
  name: string;
  scriptName: string;
  previewText: string;
  previewDuration: string;
  previewStyle: string;
  sampleStyle: string;
  sampleText: string;
  timeline: string;
  nativeScale: string;
  fixedCompletionHint: string;
  flexCompletionHint: string;
  description: string;
}

interface EditionCopy {
  name: string;
  description: string;
  platforms: string;
  download: string;
  guide: string;
}

interface MarketingCopy {
  headline: readonly string[];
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
  features: Record<
    'timing' | 'onnx' | 'styleDefinition' | 'styling' | 'karaoke' | 'dsl' | 'effectLibrary' | 'livePreview' | 'videoExport' | 'mcp',
    HomeFeatureCopy
  >;
  demoControls: DemoControlsCopy;
  mcpDemo: McpDemoCopy;
  timelineDemo: TimelineDemoCopy;
  styleDefinitionDemo: StyleDefinitionDemoCopy;
  styleDemo: StyleDemoCopy;
  dslDemo: DslDemoCopy;
  effectLibraryDemo: EffectLibraryDemoCopy;
  livePreviewDemo: LivePreviewDemoCopy;
  karaokeDemo: KaraokeDemoCopy;
  videoExportDemo: VideoExportDemoCopy;
  modelTraining: {
    title: string;
    recordings: string;
    intervals: string;
    coverage: string;
    hours: string;
    source: string;
  };
  playDemo: string;
  mobileDemo: Feature;
  editionsTitle: string;
  editions: Record<Product, EditionCopy>;
}

export const marketingCopy: Record<Locale, MarketingCopy> = {
  'zh-cn': {
    headline: ['下一代', '字幕工作台'],
    introduction: '原文一轨，译文一轨。看着波形拖动字幕，对准角色开口的那一刻。想强调哪几个字，就给它们加个动效。做好后，直接导出带字幕的视频。',
    comparison: {
      label: '拖动比较浅色和深色主题',
      light: '浅色',
      dark: '深色',
      desktopAlt: 'AegiNext 桌面工作台，浅色和深色界面使用同样的面板布局',
      mobileAlt: 'AegiNext 移动版工作台',
      mobileIconAlt: 'AegiNext 移动版图标',
    },
    featuresTitle: '从打轴到成片',
    features: {
      timing: {
        title: '原文和译文，分轨对齐',
        description: '两条轨道共用一条时间线。哪句译文出早了，就把它往后拖一点，再放一遍听听。',
      },
      styleDefinition: {
        title: '给笑点换个颜色',
        description: '普通对白用米白色，到了「估计早被举报了吧」这句，换成金色。调好的样式可以用在一句字幕上，也可以套给整条轨道。',
        highlights: [
          { title: '把字幕摆到画面上方', description: '按住 Shift 和 Alt 点九宫格，选好字幕的位置。换画幅时，还能选按宽度或高度缩放。' },
          { title: '下一句沿用这个样式', description: '开启「自动应用轨道样式」，新加的对白也会用这套字号和颜色。' },
        ],
      },
      karaoke: {
        title: '唱到哪个字，就亮哪个字',
        description: '连着唱的词可以合在一起。遇到拖长的「夜」，把这个字的高亮也拉长，让颜色跟着歌声走。',
        highlights: [
          { title: '两个字，分开对拍', description: '拆开「永い」，就能分别调整「永」和「い」亮起的时间。' },
          { title: '给重音换个颜色', description: '几个字合在一起计时，也能让其中一个字亮起时用另一种颜色。' },
        ],
      },
      styling: {
        title: '让几个字动起来',
        description: '选中想强调的字，加上缩放关键帧，让它们在说出口时弹一下。弹多大、什么时候落回去，都能在时间线上调。',
        highlights: [
          { title: '调动作的快慢', description: '「举报」两个字先往下一沉，再弹起来。把起跳和落地的关键帧拉开，这一下就能在空中多停一会儿。' },
          { title: '让字幕一点点露出来', description: '在预览里拖动蒙版节点，用关键帧改变蒙版的形状，控制哪里先露出来。' },
        ],
      },
      dsl: {
        title: '写好的动效，下句接着用',
        description: '把弹入动画写成 .aegifx 脚本。下次遇到一句包袱，套上同一个效果，再单独调这一句的幅度和时长。',
        highlights: [
          { title: '边写边看', description: '在效果库里改动脚本或参数，预览就能看到这一句弹多大。' },
          { title: '换个顺序试试', description: '交换脚本和手调关键帧的顺序，看看两种动效叠起来是什么样。' },
          { title: '短句少停一会儿', description: '把停顿设为弹性时段。对白变短时，就可以先缩短停顿，保留弹入的节奏。' },
        ],
      },
      effectLibrary: {
        title: '把样式、字体和特效一起发给搭档',
        description: '选好这集用过的样式和特效，连同字体打成一个包。搭档导入后，下一集就能接着用。',
        highlights: [
          { title: '同名样式，自己选', description: '导入前就能看到重名项。可以换成搭档的版本，也可以保留自己的样式，只收下新特效。' },
        ],
      },
      livePreview: {
        title: '画面和字幕都跟手',
        description: '快速拖动时间线，边拖边看对应的画面和字幕。放大调一句，缩小看整段，来回滚动也顺畅。',
      },
      videoExport: {
        title: '做好的字幕，直接出片',
        description: '把字幕烧录进视频，字色和动效都留在画面里。想让观众自己开关字幕，也可以把字幕封装成视频里的一条轨道。',
        highlights: [
          { title: '先出一份试看版', description: '在支持的设备上开启硬件编码，把压制速度调到「极快」。' },
          { title: '保留原片画质', description: '内挂字幕时，原视频和音轨会直接复制到成片里。' },
        ],
      },
      mcp: {
        title: '让 AI 先听写一遍',
        description: '在桌面版通过 MCP 连上 AI，让它把对白和译文写进字幕轨。播放原片，就能逐句校对。',
        highlights: [
          { title: '接上常用的 AI', description: '在「设置 → MCP」里注册客户端，还能在同一处装上字幕制作 Skill。' },
          { title: '先听拿不准的几句', description: '请 AI 把听不清的对白标红，校对时就能先回听这几句。' },
        ],
      },
      onnx: {
        title: '找到一句话的开头和结尾',
        description: 'Koumori 在电脑上分析人声，标出可能的起止点。把字幕边缘拖到标记附近，就会自动吸附。',
      },
    },
    demoControls: { replay: '从头播放' },
    mcpDemo: {
      label: '制作中日双语字幕',
      thinking: '思考中',
      calling: '调用 AegiNext 工具',
      checked: '已检查预览',
      prompt: '给《被搭讪了》做中日双语字幕，中文在上、日文在下。给笑点加点特效，标记听不清的地方。',
      response: '已对齐中日两轨的 65 组时间段。笑点加了短动效，听不清的地方已标红，并抽帧检查了上下排版。',
      screenshotAlt: '《被搭讪了》的时间线，中文译文在上，日文原文在下，两轨时间对齐',
      actions: ['查找已打开的工程', '转写原片对白', '导入中文和日文轨', '给笑点添加特效', '抽帧检查排版'],
    },
    timelineDemo: {
      timeline: '时间线',
      waveform: '波形',
      spectrum: '语谱图',
      translation: '中文',
      original: '日文',
      timingDescription: '拖动「就是忍不住嘛」并修剪右边缘，预览随播放头定位。与日文原文对齐后，回放这句中日字幕。',
      snapDescription: '拖动「就是忍不住嘛」的右边缘，预览停在对应画面。边缘吸附到预测终点后，回放整句。',
    },
    styleDefinitionDemo: {
      duplicate: '复制',
      presetLabel: '名称',
      copySuffix: '副本',
      library: '样式库',
      preview: '预览文字',
      typography: '字体',
      size: '字号',
      lineHeight: '行高',
      outline: '描边宽度',
      save: '保存',
      fill: '颜色',
      anchor: '锚点预设',
      referenceResolution: '参考分辨率',
      referenceWidth: '参考宽度',
      referenceHeight: '参考高度',
      automaticPosition: '自动排版',
      matchDimensions: '匹配宽度或高度',
      matchWidth: '宽度（0）',
      matchHeight: '高度（1）',
      trackStyle: '轨道字幕样式',
      trackStylePrompt: '更新轨道字幕样式？',
      trackCommands: {
        add: '新增轨道',
        rename: '重命名轨道',
        delete: '删除轨道',
        moveUp: '轨道上移',
        moveDown: '轨道下移',
        collapse: '折叠轨道',
        hide: '在预览和视频压制中隐藏此轨道',
        autoApply: '自动应用轨道样式',
      },
      trackStyleMessage: '将轨道“{0}”的预设更换为“{1}”。\n\n是否同时更新本轨已有的 {2} 条字幕？\n选择“否”只修改后续新建字幕使用的样式。',
      trackCancel: '取消',
      updateExisting: '是',
      futureOnly: '否',
      description: '复制 zh-base 并改名为 zh-punch。输入 #FFD777 后，色块和对白都变成金色。按住 Shift 和 Alt 选锚点移动字幕，切换画布尺寸查看缩放，再从轨道菜单把样式应用到已有的中文字幕。',
    },
    styleDemo: {
      preview: '视频预览',
      effects: '特效',
      playhead: '编辑播放头时刻',
      scope: '作用范围',
      whole: '整字幕',
      state: '外观状态',
      normal: '普通',
      transform: '变换',
      position: '位置',
      scale: '缩放',
      typography: '文字排版',
      fill: '填充',
      color: '颜色',
      outline: '描边',
      timeline: '时间线',
      track: '中文',
      scriptClip: '淡入',
      description: '在「估计早被举报了吧」里选中「举报」。这两个字变成金色，跟着位置和缩放关键帧向上弹起，落下后又轻轻跳了一下。',
    },
    dslDemo: {
      library: '效果库',
      scripts: '特效脚本',
      name: '名称',
      scriptName: '字幕弹入',
      previewText: '预览文本',
      previewDuration: '时长（秒）',
      previewStyle: '预览样式',
      sampleStyle: 'zh-punch',
      sampleText: '估计早被举报了吧',
      timeline: '时间线',
      nativeScale: '原生缩放',
      fixedCompletionHint: '固定时长，单位使用 s 或 ms。',
      flexCompletionHint: '按权重分配片段的剩余时长。',
      description: '写入 v3 脚本，通过代码提示选中并插入 flex 1。提高预览缩放幅度后，禁用脚本实例、交换通道顺序，再把实例从 2 秒缩短到 1.2 秒。',
    },
    effectLibraryDemo: {
      title: '导入与导出',
      exportLibrary: '导出效果库',
      importPreview: '导入预览',
      styles: '样式库',
      effects: '特效脚本',
      format: '导出格式',
      packageFormat: '效果库包',
      withoutFonts: '不导出字体',
      exportSelected: '导出所选素材',
      conflict: '冲突',
      newItem: '新增',
      replace: '替换',
      importItem: '导入',
      skip: '跳过',
      confirmImport: '确认导入',
      exported: '素材导出完成',
      imported: '已导入 1 项 · 替换 1 项 · 字体已就绪',
      chooseFiles: '选择文件或包',
      independentFormat: '独立文件',
      description: '勾选 zh-punch 和「笑点弹入」，选效果库包并导出。打开「选择文件或包」导入，展开同名样式的处理菜单，选择替换并确认。',
    },
    karaokeDemo: {
      title: '高亮',
      axis: '高亮时间',
      preview: '视频预览',
      split: '拆分为逐字',
      merge: '合并所选计时组',
      description: '选中《夜半旋律》的「永い」，等分成「永」「い」。按住 Shift 连选后合回原时段，拖长「夜」，再播放查看整句扫色。',
    },
    livePreviewDemo: {
      title: '视频预览',
      smooth: '流畅 · 540p',
      high: '高清 · 1080p',
      timeline: '时间线',
      lowest: '低清 · 320p',
      standard: '标准 · 720p',
      description: '沿着时间线拖动，《被搭讪了》的画面和中日两行字幕随位置一起切换。',
    },
    videoExportDemo: {
      title: '压制',
      method: '导出方式',
      burnIn: '烧录字幕',
      codec: '视频编码',
      container: '输出格式',
      hardware: '使用 GPU 硬件视频编码',
      speed: '速度',
      rateControl: '码率控制',
      bitrate: '视频目标码率（Mbps）',
      cancel: '取消',
      encoding: '正在压制',
      complete: '压制完成',
      subtitleMux: '内挂字幕（仅封装）',
      audioExport: '导出音轨',
      auto: '自动',
      vbr: 'VBR · 可变码率',
      cbr: 'CBR · 恒定目标码率',
      speeds: ['最精细', '较慢', '精细', '标准', '快速', '较快', '很快', '极快', '最快'],
      description: '选择烧录字幕和 H.264，打开 GPU 编码，把速度从「标准」调到「极快」，再开始压制并查看进度。',
    },
    modelTraining: {
      title: '训练数据',
      recordings: '训练切片',
      intervals: '人工校对的字幕区间',
      coverage: '已校对的音频覆盖时长',
      hours: '小时',
      source: '查看训练数据来源',
    },
    playDemo: '播放演示',
    mobileDemo: {
      title: '移动工作台',
      description: '用触控调整字幕时间，在预览中查看结果。',
    },
    editionsTitle: '桌面版和移动版',
    editions: {
      desktop: {
        name: 'AegiNext 桌面版',
        description: '把预览、波形和时间线摆到顺手的位置。在电脑上排好双语字幕、细调动效，直接压制成片。',
        platforms: 'Windows · macOS',
        download: '下载桌面版',
        guide: '桌面版快速开始',
      },
      mobile: {
        name: 'AegiNext 移动版',
        description: '把工程和原片带到手机或平板上。双指放大时间线，拖一拖字幕边缘，就能接着调上一句。',
        platforms: 'iOS / iPadOS 26+ · Android 14+（ARM64）',
        download: '获取移动版',
        guide: '移动版快速开始',
      },
    },
  },
  ja: {
    headline: ['次世代の', '字幕制作環境'],
    introduction: 'セリフと訳文は別々のトラックに。波形を見て字幕を合わせ、オチのひと言を弾ませます。そのまま字幕付きの動画を書き出せます。',
    comparison: {
      label: 'ドラッグしてライトテーマとダークテーマを比較',
      light: 'ライト',
      dark: 'ダーク',
      desktopAlt: 'ライトテーマとダークテーマで同じレイアウトの AegiNext デスクトップ作業画面',
      mobileAlt: 'AegiNext モバイル版の作業画面',
      mobileIconAlt: 'AegiNext モバイル版のアプリアイコン',
    },
    featuresTitle: 'タイミング調整から動画の書き出しまで',
    features: {
      timing: {
        title: '原文と訳文のタイミングをそろえる',
        description: '二つのトラックが同じタイムラインに並びます。訳が少し早く出たら、その一行だけ右へずらして聞き直せます。',
      },
      styleDefinition: {
        title: 'オチのひと言は金色で',
        description: '普段の字幕はクリーム色。「多分通報されてるよね」のひと言だけ金色に。作ったスタイルは一行にも、トラック全体にも使えます。',
        highlights: [
          { title: '字幕を画面の上に置く', description: 'Shift と Alt を押しながら、9つのマスから字幕を置く位置を選びます。画面サイズを変えたとき、幅と高さのどちらに合わせて拡大するかも選べます。' },
          { title: '次のセリフにも同じ書式を', description: 'トラックのスタイルを自動適用すると、後から足した字幕にも同じ文字サイズと色が使われます。' },
        ],
      },
      karaoke: {
        title: '歌に合わせて、一文字ずつ色が変わる',
        description: '続けて歌う言葉はひとまとめに。「夜」を長く伸ばすところでは、その文字のハイライトも伸ばして、歌声と色の動きをそろえます。',
        highlights: [
          { title: '一文字ずつ拍に合わせる', description: '「永い」を二つに分けて、「永」と「い」が光り始めるタイミングを別々に調整できます。' },
          { title: 'アクセントは違う色で', description: 'ひと続きに歌うフレーズでも、一文字だけハイライトの色を変えられます。' },
        ],
      },
      styling: {
        title: '強調したい言葉だけ動かす',
        description: '文字を選んで拡大率のキーフレームを打つと、そのひと言が声に合わせて弾みます。どこまで大きくするか、いつ元に戻すかはタイムラインで調整できます。',
        highlights: [
          { title: '動きに緩急をつける', description: '「举报」の二文字が少し沈んでから跳ね上がります。踏み切りと着地のキーフレームを離すと、ふわっと長めに跳ねます。' },
          { title: '文字を少しずつ見せる', description: 'プレビュー上でマスクの制御点を動かし、キーフレームで形を変えると、文字が現れる範囲を調整できます。' },
        ],
      },
      dsl: {
        title: '作った動きを次のセリフにも',
        description: '文字が弾む動きを .aegifx スクリプトにしておけば、次のオチにも使えます。どこまで大きくするか、どのくらい動かすかはセリフごとに決められます。',
        highlights: [
          { title: '書きながら動きを確かめる', description: 'ライブラリでスクリプトや数値を変えると、その場のプレビューで弾み方を確かめられます。' },
          { title: '重ねる順番を変える', description: 'スクリプトと手で打ったキーフレームの順番を入れ替え、重なったときの動きを試せます。' },
          { title: '短いセリフなら、間も短く', description: '間の長さを可変にしておけば、セリフが短くなったときも、まず間を詰めて動きのリズムを保てます。' },
        ],
      },
      effectLibrary: {
        title: '字幕の素材をまとめて渡す',
        description: '今回使ったスタイル、エフェクト、フォントを一つのファイルにまとめて渡せます。次の回を担当する人も、読み込むだけで同じ素材を使えます。',
        highlights: [
          { title: '同名のスタイルは選んで取り込む', description: '読み込む前に名前の重複を確認できます。届いたスタイルに入れ替えたり、手元のものを残して新しいエフェクトだけ取り込んだりできます。' },
        ],
      },
      livePreview: {
        title: '映像も字幕もついてくる',
        description: 'タイムラインをすばやくドラッグしても、その位置の映像と字幕がすぐに見えます。一行を細かく直すときは拡大、全体を見るときは縮小。前後のスクロールも滑らかです。',
      },
      videoExport: {
        title: '字幕をつけて、そのまま書き出す',
        description: '字幕を焼き込めば、文字の色も動きも映像に残ります。見る人が表示を切り替えられるように、字幕を独立したトラックとして動画に入れることもできます。',
        highlights: [
          { title: 'まずは試写用に一本', description: '対応機器ならハードウェアエンコードを有効にして、速度を「超高速」に設定できます。' },
          { title: '元の画質を保つ', description: '字幕を別トラックとして加えるときは、元の映像と音声がそのままコピーされます。' },
        ],
      },
      mcp: {
        title: '文字起こしはAIに',
        description: 'デスクトップ版に MCP でAIをつなぐと、セリフの文字起こしと翻訳を字幕トラックに書き込めます。元の映像を再生しながら、一行ずつ確認できます。',
        highlights: [
          { title: 'いつものAIをつなぐ', description: '「設定 → MCP」でクライアントを登録し、同じ画面から字幕制作用のスキルを追加できます。' },
          { title: '聞き取りにくい箇所に印を', description: '聞き取れなかったセリフを赤くしておくよう頼めば、その箇所から聞き直せます。' },
        ],
      },
      onnx: {
        title: '声の始まりと終わりに合わせる',
        description: 'Koumori がパソコン上で音声を解析し、話し始めと話し終わりの候補に印をつけます。字幕の端を印に近づけると、その位置にスナップします。',
      },
    },
    demoControls: { replay: '最初から再生' },
    mcpDemo: {
      label: '日中バイリンガル字幕を作成',
      thinking: '考え中',
      calling: 'AegiNext ツールを実行中',
      checked: 'プレビュー確認済み',
      prompt: '『被搭讪了』に中国語と日本語の字幕を付けて。中国語を上、日本語を下に。笑いどころに効果を付け、聞き取れない箇所には印を付けて。',
      response: '中国語と日本語の65区間をそろえました。笑いどころに短い効果を付け、不明な箇所を赤でマークし、プレビュー画像で配置を確認しました。',
      screenshotAlt: '『被搭讪了』のタイムライン。中国語が上、日本語が下で、両方のタイミングがそろっている',
      actions: ['開いているプロジェクトを確認', 'セリフを文字起こし', '中国語と日本語のトラックを読み込み', '笑いどころに効果を追加', 'プレビュー画像で配置を確認'],
    },
    timelineDemo: {
      timeline: 'タイムライン',
      waveform: '波形',
      spectrum: 'スペクトル',
      translation: '中国語',
      original: '日本語',
      timingDescription: '「なんか抑えきれなくて」の中国語字幕を移動し、右端をドラッグするとプレビューも追従します。日本語字幕とそろえた後、そのセリフを再生します。',
      snapDescription: '中国語字幕の右端をドラッグして対応するフレームを確認し、予測された終了位置にスナップしたらセリフを再生します。',
    },
    styleDefinitionDemo: {
      duplicate: '複製',
      presetLabel: '名前',
      copySuffix: 'コピー',
      library: 'スタイルライブラリ',
      preview: 'プレビューの文字列',
      typography: 'フォント',
      size: 'サイズ',
      lineHeight: '行の高さ',
      outline: '縁取りの太さ',
      save: '保存',
      fill: '塗りつぶし',
      anchor: 'アンカープリセット',
      referenceResolution: '基準解像度',
      referenceWidth: '基準幅',
      referenceHeight: '基準の高さ',
      automaticPosition: '自動配置',
      matchDimensions: '幅と高さの基準',
      matchWidth: '幅（0）',
      matchHeight: '高さ（1）',
      trackStyle: 'トラックの字幕スタイル',
      trackStylePrompt: 'トラックの字幕スタイルを更新しますか？',
      trackCommands: {
        add: 'トラックを追加',
        rename: 'トラック名を変更',
        delete: 'トラックを削除',
        moveUp: 'トラックを上へ移動',
        moveDown: 'トラックを下へ移動',
        collapse: 'トラックを折りたたむ',
        hide: 'プレビューと動画書き出しでこのトラックを非表示にする',
        autoApply: 'トラックのスタイルを自動適用',
      },
      trackStyleMessage: 'トラック「{0}」のプリセットを「{1}」に変更します。\n\nこのトラックにある字幕 {2} 件も更新しますか？\n「いいえ」を選ぶと、今後作成する字幕のスタイルだけを変更します。',
      trackCancel: 'キャンセル',
      updateExisting: 'はい',
      futureOnly: 'いいえ',
      description: 'zh-base を複製して zh-punch に改名し、色に #FFD777 を入力すると見本とセリフが金色に変わります。Shift と Alt を押したままアンカーを選び、画面サイズを変えて字幕の位置と大きさを確認。最後に入力済みの中国語字幕にもスタイルを適用します。',
    },
    styleDemo: {
      preview: '動画プレビュー',
      effects: 'エフェクト',
      playhead: '再生ヘッド位置を編集',
      scope: '適用範囲',
      whole: '字幕全体',
      state: '表示状態',
      normal: '通常',
      transform: '変形',
      position: '位置',
      scale: '拡大率',
      typography: '文字組み',
      fill: '塗り',
      color: '色',
      outline: '縁取り',
      timeline: 'タイムライン',
      track: '中国語',
      scriptClip: 'フェードイン',
      description: '「估计早被举报了吧」の中から「举报」を選びます。金色になった二文字が、位置と拡大率のキーフレームに合わせて跳ね上がり、着地してもう一度小さく弾みます。',
    },
    dslDemo: {
      library: 'エフェクトライブラリ',
      scripts: 'エフェクトスクリプト',
      name: '名前',
      scriptName: 'ポップイン',
      previewText: 'プレビュー用テキスト',
      previewDuration: '長さ（秒）',
      previewStyle: 'プレビュースタイル',
      sampleStyle: 'zh-punch',
      sampleText: '估计早被举报了吧',
      timeline: 'タイムライン',
      nativeScale: '標準の拡大率',
      fixedCompletionHint: '固定の長さ。単位は s または ms です。',
      flexCompletionHint: 'この重みに応じてクリップの残り時間を割り当てます。',
      description: 'v3 スクリプトを入力し、補完候補から flex 1 を挿入します。拡大率を上げ、インスタンスを無効にし、チャンネルの順序を入れ替えて、長さを 2 秒から 1.2 秒に短縮します。',
    },
    effectLibraryDemo: {
      title: 'インポートとエクスポート',
      exportLibrary: 'エフェクトライブラリをエクスポート',
      importPreview: 'インポートのプレビュー',
      styles: 'スタイルライブラリ',
      effects: 'エフェクトスクリプト',
      format: 'エクスポート形式',
      packageFormat: 'ライブラリパッケージ',
      withoutFonts: 'フォントを含めない',
      exportSelected: '選んだ素材をエクスポート',
      conflict: '競合',
      newItem: '新規',
      replace: '置換',
      importItem: 'インポート',
      skip: 'スキップ',
      confirmImport: 'インポートを確定',
      exported: '素材のエクスポートが完了',
      imported: 'インポート 1 件、置換 1 件、フォントの準備完了',
      chooseFiles: 'ファイルまたはパッケージを選択',
      independentFormat: '個別ファイル',
      description: 'zh-punch と「笑点弹入」を選び、ライブラリパッケージに書き出します。パッケージを読み込み、同名スタイルのメニューで「置換」を選んで確定します。',
    },
    karaokeDemo: {
      title: 'ハイライト',
      axis: 'ハイライトのタイミング',
      preview: 'プレビュー',
      split: '文字へ分割',
      merge: '選択した計時グループを結合',
      description: '『夜更けの旋律』の「永い」を「永」と「い」に等分します。Shift を押して両方を選び、元の区間に結合します。「夜」を伸ばし、再生して色の移り変わりを確認します。',
    },
    livePreviewDemo: {
      title: '動画プレビュー',
      smooth: 'スムーズ · 540p',
      high: '高画質 · 1080p',
      timeline: 'タイムライン',
      lowest: '低画質 · 320p',
      standard: '標準 · 720p',
      description: 'タイムラインをドラッグすると、『被搭讪了』の映像と日中の字幕がその位置に合わせて切り替わります。',
    },
    videoExportDemo: {
      title: 'エンコード',
      method: '書き出し方法',
      burnIn: '字幕を焼き込む',
      codec: '動画コーデック',
      container: '出力形式',
      hardware: 'GPU ハードウェア動画エンコードを使用',
      speed: '速度',
      rateControl: 'レート制御',
      bitrate: '動画の目標ビットレート（Mbps）',
      cancel: 'キャンセル',
      encoding: 'エンコード中',
      complete: 'エンコード完了',
      subtitleMux: '字幕を内蔵（ストリームコピー）',
      audioExport: '音声トラックを書き出し',
      auto: '自動',
      vbr: 'VBR · 可変ビットレート',
      cbr: 'CBR · 固定目標ビットレート',
      speeds: ['非常に低速', 'やや低速', '低速', '標準', '高速', 'やや高速', '非常に高速', '超高速', '最速'],
      description: '字幕の焼き込みと H.264 を選び、GPU エンコードを有効にします。速度を「標準」から「超高速」に変え、エンコードを開始して進捗を確認します。',
    },
    modelTraining: {
      title: '学習データ',
      recordings: '学習用クリップ',
      intervals: '人の手で確認した字幕区間',
      coverage: '確認済みの音声の長さ',
      hours: '時間',
      source: '学習データの出典',
    },
    playDemo: 'デモを再生',
    mobileDemo: {
      title: 'モバイル版の作業画面',
      description: 'タッチ操作で字幕のタイミングを調整し、動画で確認します。',
    },
    editionsTitle: 'デスクトップ版とモバイル版',
    editions: {
      desktop: {
        name: 'AegiNext デスクトップ版',
        description: 'プレビュー、波形、タイムラインを使いやすい位置に。原文と訳文をそろえ、動きを細かく整えて、そのまま動画を書き出せます。',
        platforms: 'Windows · macOS',
        download: 'デスクトップ版をダウンロード',
        guide: 'デスクトップ版の使い方',
      },
      mobile: {
        name: 'AegiNext モバイル版',
        description: 'プロジェクトと元の動画をスマホやタブレットに移して、編集の続きを。タイムラインを2本指で広げれば、字幕の端を指先で細かく調整できます。',
        platforms: 'iOS / iPadOS 26 以降 · Android 14 以降（ARM64）',
        download: 'モバイル版を入手',
        guide: 'モバイル版の使い方',
      },
    },
  },
  en: {
    headline: ['Next-gen subtitle workbench'],
    introduction: 'One track for the dialogue, one for the translation. Use the waveform to time each line. Give the punchline a little bounce, then export your video with the subtitles in place.',
    comparison: {
      label: 'Drag to compare light and dark themes',
      light: 'Light',
      dark: 'Dark',
      desktopAlt: 'The same AegiNext desktop workspace in light and dark themes',
      mobileAlt: 'AegiNext mobile workspace',
      mobileIconAlt: 'AegiNext Mobile app icon',
    },
    featuresTitle: 'From timing to delivery',
    features: {
      timing: {
        title: 'Keep both languages in sync',
        description: 'The dialogue and translation sit on separate tracks on the same timeline. If a translation comes in early, nudge that line to the right and play it back.',
      },
      styleDefinition: {
        title: 'Give the punchline its own color',
        description: 'Most of the dialogue in this clip is cream. Switch to gold for the punchline. A style can go on a single line or a whole track.',
        highlights: [
          { title: 'Place a line at the top of the frame', description: 'Hold Shift and Alt and click a spot on the nine-point grid. If the frame size changes, choose whether the text scales with its width or height.' },
          { title: 'Carry the style into the next line', description: 'Turn on automatic track styles so new lines use the same size and color.' },
        ],
      },
      karaoke: {
        title: 'Light up each word as it’s sung',
        description: 'Keep words that run together in one phrase. When the singer holds 夜 (“night”), stretch its highlight to match the note.',
        highlights: [
          { title: 'Give each character its own cue', description: 'Split 永い into 永 and い to set the moment each character lights up.' },
          { title: 'Accent a word with color', description: 'Even within a phrase that shares one timing, a single character can light up in a different color.' },
        ],
      },
      styling: {
        title: 'Make a word bounce',
        description: 'Add scale keyframes to the words you want to emphasize so they bounce as they’re spoken. On the timeline, set how big they get and when they settle back.',
        highlights: [
          { title: 'Set the pace', description: '举报 (“report”) dips, then springs up. Move the takeoff and landing keyframes farther apart to give the word more time in the air.' },
          { title: 'Reveal the text a little at a time', description: 'Drag the points of a mask in the preview, then keyframe its shape to control which part of the subtitle shows first.' },
        ],
      },
      dsl: {
        title: 'Use that pop-in again',
        description: 'Write a .aegifx script for the pop-in. Reuse it on the next punchline and adjust the scale and timing to fit the delivery.',
        highlights: [
          { title: 'Watch it as you write', description: 'Change the script or its settings in the library to see the bounce in the preview.' },
          { title: 'Try a different order', description: 'Swap the script and your hand-set keyframes on the timeline to see how the two motions combine.' },
          { title: 'Leave room for a shorter line', description: 'Give the hold a flexible duration. It can shorten first, so the pop-in keeps its rhythm.' },
        ],
      },
      effectLibrary: {
        title: 'Share styles, fonts, and effects',
        description: 'Bundle this episode’s styles and effects with the fonts they use. Your teammate can import one file and start work on the next episode.',
        highlights: [
          { title: 'Choose what to bring in', description: 'The import preview flags matching names. Use your teammate’s version or keep your own style and take just the new effect.' },
        ],
      },
      livePreview: {
        title: 'Video and subtitles keep up',
        description: 'Drag quickly through the timeline and the picture and subtitles move together. Zoom in to fine-tune a line, then zoom out and scroll smoothly through the scene.',
      },
      videoExport: {
        title: 'Export the subtitled video',
        description: 'Burn in the subtitles to keep their colors and animation in the picture. To let viewers turn subtitles on or off, include them as a separate track.',
        highlights: [
          { title: 'Make a review copy', description: 'On supported devices, turn on hardware encoding and choose the Superfast preset.' },
          { title: 'Keep the original picture quality', description: 'When you add a separate subtitle track, the original video and audio are copied straight into the output.' },
        ],
      },
      mcp: {
        title: 'Let AI transcribe the scene',
        description: 'Connect your AI tool to the desktop app through MCP. It can transcribe the dialogue, translate it, and put both on your subtitle tracks. Play the original clip to check each line.',
        highlights: [
          { title: 'Connect your usual AI tool', description: 'Register a client in Settings → MCP and add the bundled subtitling skill from the same screen.' },
          { title: 'Listen to the uncertain lines first', description: 'Ask the AI to mark hard-to-hear dialogue in red so you can review those lines first.' },
        ],
      },
      onnx: {
        title: 'Catch the start and end of a line',
        description: 'Koumori analyzes the audio on your computer and marks where speech is likely to start or stop. Drag a subtitle edge near a mark and it snaps into place.',
      },
    },
    demoControls: { replay: 'Play from the beginning' },
    mcpDemo: {
      label: 'Create Chinese and Japanese subtitles',
      thinking: 'Thinking',
      calling: 'Calling AegiNext tools',
      checked: 'Preview checked',
      prompt: 'Make bilingual subtitles for “被搭讪了”, with Chinese above Japanese. Add effects to the jokes and mark any lines you can’t make out.',
      response: 'I aligned 65 intervals across the Chinese and Japanese tracks, added short effects to the jokes, marked unclear dialogue in red, and checked the layout in preview frames.',
      screenshotAlt: 'Timeline from 被搭讪了 with the Chinese track above the Japanese track and the two tracks aligned',
      actions: ['Find the open project', 'Transcribe the dialogue', 'Import the Chinese and Japanese tracks', 'Add effects to the jokes', 'Capture frames to check the layout'],
    },
    timelineDemo: {
      timeline: 'Timeline',
      waveform: 'Waveform',
      spectrum: 'Spectrum',
      translation: 'Chinese',
      original: 'Japanese',
      timingDescription: 'Drag the Chinese subtitle into place and trim its right edge while the preview follows. Play back the line to see both languages together.',
      snapDescription: 'Drag the right edge of the Chinese subtitle to see the corresponding frame. When it snaps to the predicted end, the full line plays back.',
    },
    styleDefinitionDemo: {
      duplicate: 'Duplicate',
      presetLabel: 'Name',
      copySuffix: 'copy',
      library: 'Style Library',
      preview: 'Preview text',
      typography: 'Font',
      size: 'Font size',
      lineHeight: 'Line height',
      outline: 'Outline width',
      save: 'Save',
      fill: 'Color',
      anchor: 'Anchor presets',
      referenceResolution: 'Reference resolution',
      referenceWidth: 'Reference width',
      referenceHeight: 'Reference height',
      automaticPosition: 'Automatic',
      matchDimensions: 'Match width or height',
      matchWidth: 'Width (0)',
      matchHeight: 'Height (1)',
      trackStyle: 'Track subtitle style',
      trackStylePrompt: 'Update track subtitle styles?',
      trackCommands: {
        add: 'Add track',
        rename: 'Rename track',
        delete: 'Delete track',
        moveUp: 'Move track up',
        moveDown: 'Move track down',
        collapse: 'Collapse track',
        hide: 'Hide this track in preview and video export',
        autoApply: 'Automatically apply track style',
      },
      trackStyleMessage: 'Change the preset on “{0}” to “{1}”.\n\nAlso update the {2} existing subtitles on this track?\nChoose No to update only the style used by future subtitles.',
      trackCancel: 'Cancel',
      updateExisting: 'Yes',
      futureOnly: 'No',
      description: 'Duplicate zh-base, rename it zh-punch and enter #FFD777 to turn the swatch and the dialogue gold. Hold Shift and Alt while clicking an anchor, resize the canvas to see how the subtitle scales, then apply the style to the existing Chinese subtitles.',
    },
    styleDemo: {
      preview: 'Video Preview',
      effects: 'Effects',
      playhead: 'Editing at playhead',
      scope: 'Scope',
      whole: 'Whole subtitle',
      state: 'Visual state',
      normal: 'Normal',
      transform: 'Transform',
      position: 'Position',
      scale: 'Scale',
      typography: 'Typography',
      fill: 'Fill',
      color: 'Color',
      outline: 'Outline',
      timeline: 'Timeline',
      track: 'Chinese',
      scriptClip: 'Fade in',
      description: 'In 估计早被举报了吧, the editor selects 举报 (“report”). The two characters turn gold, spring up, then settle with a smaller bounce as the playhead follows their position and scale keyframes.',
    },
    dslDemo: {
      library: 'Effect Library',
      scripts: 'Effect Scripts',
      name: 'Name',
      scriptName: 'Subtitle pop',
      previewText: 'Preview text',
      previewDuration: 'Duration (s)',
      previewStyle: 'Preview style',
      sampleStyle: 'zh-punch',
      sampleText: '估计早被举报了吧',
      timeline: 'Timeline',
      nativeScale: 'Native scale',
      fixedCompletionHint: 'Fixed duration; seconds or milliseconds.',
      flexCompletionHint: 'Share all remaining clip time using this weight.',
      description: 'Write a v3 script and insert flex 1 from the completion list. Raise the preview scale, disable the instance, reorder the channels, and trim the instance from 2 seconds to 1.2 seconds.',
    },
    effectLibraryDemo: {
      title: 'Import and export',
      exportLibrary: 'Export Effect Library',
      importPreview: 'Import preview',
      styles: 'Styles',
      effects: 'Effect scripts',
      format: 'Export format',
      packageFormat: 'Library package',
      withoutFonts: 'Exclude fonts',
      exportSelected: 'Export selected assets',
      conflict: 'Conflict',
      newItem: 'New',
      replace: 'Replace',
      importItem: 'Import',
      skip: 'Skip',
      confirmImport: 'Confirm import',
      exported: 'Assets exported',
      imported: '1 imported, 1 replaced, fonts ready',
      chooseFiles: 'Choose files or packages',
      independentFormat: 'Individual files',
      description: 'Select zh-punch and the 笑点弹入 pop-in script, then export a library package. Open the package for import, choose Replace for the conflicting style and confirm.',
    },
    karaokeDemo: {
      title: 'Highlight',
      axis: 'Highlight timing',
      preview: 'Preview',
      split: 'Split into characters',
      merge: 'Merge selected timing groups',
      description: 'Split “永い” from 夜更けの旋律 into equal groups for “永” and “い”. Shift-click to select both and merge them into the original interval. Extend “夜”, then play back the color sweep across the line.',
    },
    livePreviewDemo: {
      title: 'Video preview',
      smooth: 'Smooth · 540p',
      high: 'High · 1080p',
      timeline: 'Timeline',
      lowest: 'Low · 320p',
      standard: 'Standard · 720p',
      description: 'As the playhead moves along the timeline, the preview shows the matching video frame and its Chinese and Japanese subtitles.',
    },
    videoExportDemo: {
      title: 'Encode',
      method: 'Export method',
      burnIn: 'Burn in subtitles',
      codec: 'Video codec',
      container: 'Output format',
      hardware: 'Use GPU hardware video encoding',
      speed: 'Speed',
      rateControl: 'Rate control',
      bitrate: 'Target video bitrate (Mbps)',
      cancel: 'Cancel',
      encoding: 'Encoding',
      complete: 'Encode complete',
      subtitleMux: 'Embed subtitles (stream copy)',
      audioExport: 'Export audio track',
      auto: 'Automatic',
      vbr: 'VBR · Variable bitrate',
      cbr: 'CBR · Constant target bitrate',
      speeds: ['Very slow', 'Slower', 'Slow', 'Medium', 'Fast', 'Faster', 'Very fast', 'Superfast', 'Ultrafast'],
      description: 'Select subtitle burn-in and H.264, enable GPU encoding and change the speed from Medium to Superfast. Start the encode and watch its progress.',
    },
    modelTraining: {
      title: 'Training data',
      recordings: 'Training clips',
      intervals: 'Manually reviewed subtitle intervals',
      coverage: 'Reviewed audio coverage',
      hours: 'hours',
      source: 'Training data source',
    },
    playDemo: 'Play demo',
    mobileDemo: {
      title: 'Mobile workspace',
      description: 'Adjust subtitle timings with touch and check the result in the video preview.',
    },
    editionsTitle: 'Desktop and mobile',
    editions: {
      desktop: {
        name: 'AegiNext Desktop',
        description: 'Arrange the preview, waveform, and timeline the way you like. Time both languages, fine-tune the animation, and export the subtitled video.',
        platforms: 'Windows · macOS',
        download: 'Download for desktop',
        guide: 'Desktop quick start',
      },
      mobile: {
        name: 'AegiNext Mobile',
        description: 'Bring the project and source video to your phone or tablet. Pinch to zoom in on the timeline, then drag a subtitle edge to pick up where you left off.',
        platforms: 'iOS / iPadOS 26+ · Android 14+ (ARM64)',
        download: 'Get the mobile app',
        guide: 'Mobile quick start',
      },
    },
  },
};
