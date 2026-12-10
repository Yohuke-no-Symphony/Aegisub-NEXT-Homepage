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
    featuresTitle: '从打轴到成片',
    features: {
      timing: {
        title: '非线性字幕轴编辑',
        description: '把原文、译文和旁白放在不同轨道，直接拖动字幕片段来移动或裁剪。波形和语谱图同轴显示，拖动时可吸附到其他片段的边界。',
      },
      styleDefinition: {
        title: '字幕样式定义',
        description: '《被搭讪了》的普通对白用米白色。复制一份样式，把字色调成金色，就有了「估计早被举报了吧」这句用的样式。',
        highlights: [
          { title: '把字幕放在想要的位置', description: '在 Aegisub 里，可以用 ASS 对齐和定位标签摆放字幕。这里按住 Shift 和 Alt 点九宫格就能把字幕移到对应位置。设好参考分辨率，换画幅时还能选按宽度还是高度缩放。' },
          { title: '给整条轨换样式', description: '右键中文轨选好样式，点「是」，已有的中文对白就一起换色。想让新加的字幕也用这套样式，勾上「自动应用轨道样式」就行。日文轨保留自己的字号和颜色。' },
        ],
      },
      karaoke: {
        title: '卡拉 OK 歌词',
        description: '拿《夜半旋律》里的「永い永い夜 超えてきたよ」试试。拆开「永い」给两个字分别对拍，遇到连唱时再合成一段。把「夜」拖长对齐拖音，播放时颜色随歌声扫过整句。',
        highlights: [
          { title: '逐字卡拍', description: '拆分只会等分选中组的时长，带组合符号的字和表情会保持完整。每个字都能独立调整起止。' },
          { title: '连唱共用一段计时', description: '文字连续、时间相接且高亮方式相同的组可以合并。组里的字仍能单独设置高亮外观。' },
        ],
      },
      styling: {
        title: '字幕关键帧特效',
        description: '字幕片段有自己的特效行。选择要调整的属性，就能在时间线上改动画，并对照视频预览。',
        highlights: [
          { title: '直接编辑关键帧和曲线', description: '展开片段的特效行，调整位置、缩放和旋转的关键帧。旋转的 X、Y、Z 分量可分别编辑曲线。' },
          { title: '给选中字词做局部动画', description: '创建一个文字范围后，可以单独移动、缩放或旋转这几个字，局部变换沿用原有排版和占位。' },
          { title: '让矢量蒙版随画面变化', description: '在视频预览中拖动蒙版节点和控制柄，用关键帧制作形变，跟随画面调整字幕的可见区域。' },
        ],
      },
      dsl: {
        title: '特效脚本 DSL',
        description: '用 .aegifx 编写可复用的字幕动画。在效果库里试调参数、预览当前草稿。应用到时间线后，每个特效实例都可以单独调整。',
        highlights: [
          { title: '非破坏性实例化', description: '每次应用都会创建独立实例。调参、裁剪或禁用实例时，脚本模板和原生关键帧都可继续编辑。' },
          { title: '声明式', description: '用属性、关键帧和时间段描述效果，预览随源码和参数更新。' },
          { title: '原生有序通道栈', description: '脚本和手工动画由同一组原生通道自下而上合成。交换顺序可以让倍率叠加或被上层的绝对值覆盖。' },
          { title: '原生弹性时间分配', description: '固定段保留指定时长，弹性段按权重分配余量。实例变短时，留白能先缩短，动作节奏仍可保留。' },
        ],
      },
      effectLibrary: {
        title: '效果库导入与导出',
        description: '想把金色的字幕和「笑点弹入」一起发给搭档？在效果库里勾上样式和脚本，就能打成一个 .aegilibrary 包。',
        highlights: [
          { title: '一个包带上字体', description: '在 Aegisub 里，样式、字体和 Automation 脚本要分别整理。这里可以把字体一起打包，对方导入后就能在应用里用。' },
          { title: '遇到同名项再决定', description: '导入前能看到哪些是新增、哪些会冲突。比如收下新脚本，原来的样式则可以保留，也可以换成包里的版本。' },
        ],
      },
      livePreview: {
        title: '流畅的实时预览',
        description: '从「可要是 Nano」听到「估计早被举报了吧」，一边播，一边看中日字幕有没有对上声音。想再听一遍，直接把播放头拖回去。',
        highlights: [
          { title: '两条轨一起看', description: 'Aegisub 能实时预览 ASS 字幕。这里的原文和译文各占一轨，挪位置、改关键帧时，直接看片就知道两行字有没有挤在一起。' },
          { title: '拖动时流畅，松手看细节', description: '拖播放头时会临时降低预览分辨率，松手就恢复所选画质。设备支持时，视频用硬件解码，画面和字幕交给 GPU 合成。' },
        ],
      },
      videoExport: {
        title: '硬件加速压制',
        description: '字幕对好了，就在工程里选「烧录字幕」。在支持的设备上可以开 GPU 编码，赶着出试看版时把速度调到「极快」。',
        highlights: [
          { title: '在编辑器里出成片', description: '用 Aegisub 做完字幕，通常还要交给外部工具压制。这里选好格式和码率就能开始。只想加一条可开关的字幕轨，也可以直接封装，省去音视频重编码。' },
          { title: '让硬件分担编码', description: '压 H.264 或 HEVC 时，Mac 可用 VideoToolbox，Windows 可用设备支持的 NVENC、QSV 或 AMF。使用 VideoToolbox 硬解时，还能在合成当前帧字幕的同时读下一帧。' },
        ],
      },
      mcp: {
        title: '桌面版的本地 MCP',
        description: '已连接的助手可以在打开的工程里转写或翻译对白，把结果写回字幕轨，再截取预览帧检查排版。',
        highlights: [
          { title: '一键配置本机 Harness', description: '在「设置 → MCP」启用支持并检测客户端，再为 ChatGPT / Codex、Claude Code、DeepSeek Harness、Google Antigravity 或 WorkBuddy 点击「注册」。AegiNext 会写入连接配置，随后在客户端重载 MCP。' },
          { title: '一键安装字幕制作 Skill', description: '在同一个客户端行点击「安装 Skill」，安装随包提供的 aeginext-mcp。新建客户端会话后即可让助手使用它。' },
        ],
      },
      onnx: {
        title: 'ONNX 智能吸附',
        description: 'Koumori 在本地以 10 毫秒为步长提取音频特征，预测人声的起止点。把字幕边缘拖到对应预测点附近，就会自动吸附。',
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
      description: '调整字幕填充并添加缩放关键帧。时间线在父字幕片段上方叠放脚本实例和原生属性行。',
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
      description: '对照时间线播放《被搭讪了》的中日字幕，拖回上一句，暂停后打开画质菜单，切到 1080p 检查字幕。',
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
    featuresTitle: 'タイミング調整から動画の書き出しまで',
    features: {
      timing: {
        title: '字幕タイムラインのノンリニア編集',
        description: '原文、訳文、ナレーションを別々のトラックに置き、字幕クリップをドラッグして移動やトリミングができます。波形とスペクトログラムを見ながら、別のクリップの端にスナップできます。',
      },
      styleDefinition: {
        title: '字幕スタイルを作る',
        description: '『被搭讪了』の中国語字幕は普段はクリーム色です。スタイルを複製して文字を金色に変えると、オチの「多分通報されてるよね」に使うスタイルができます。',
        highlights: [
          { title: '画面に合わせて字幕を配置', description: 'Aegisub では ASS の配置や座標のタグで字幕の位置を決めます。ここでは Shift と Alt を押しながら九つのアンカーの一つを選ぶと、字幕がその位置に移ります。画面の幅と高さのどちらを基準に文字を拡大するかも調整できます。' },
          { title: 'トラックごとにまとめて変更', description: '中国語トラックを右クリックしてスタイルを選び、「はい」を押すと、入力済みの中国語字幕もまとめて色が変わります。「トラックのスタイルを自動適用」をオンにすると、新しい字幕にも同じスタイルを使えます。日本語トラックは元の文字サイズと色のままです。' },
        ],
      },
      karaoke: {
        title: 'カラオケ字幕',
        description: '『夜更けの旋律』の「永い永い夜 超えてきたよ」で試します。「永い」を分けて一文字ずつ拍に合わせ、続けて歌うところは一つにつなげます。「夜」を伸ばして再生すると、歌声に合わせて色が移っていきます。',
        highlights: [
          { title: '一文字ずつ拍に合わせる', description: '選んだ区間を、見た目の一文字ごとに等分します。結合文字や絵文字を一つに保ったまま、各区間の始点と終点を調整できます。' },
          { title: '続けて歌う箇所をまとめる', description: '文字と時間が続き、同じハイライト方式の区間を結合できます。結合後も文字ごとにハイライトの見た目を設定できます。' },
        ],
      },
      styling: {
        title: '字幕のキーフレームエフェクト',
        description: '各字幕クリップにエフェクト行があります。プロパティを選び、映像プレビューを見ながらタイムラインで動きを調整できます。',
        highlights: [
          { title: 'キーフレームと曲線を直接編集', description: 'クリップのエフェクト行を展開して、位置・拡大率・回転のキーフレームを調整できます。回転の X・Y・Z の曲線は個別に編集できます。' },
          { title: '選んだ文字だけを動かす', description: '文字範囲を作ると、その部分の移動、拡大、回転を個別に設定できます。変形には元の文字配置が使われます。' },
          { title: '映像に合わせてベクターマスクを動かす', description: '映像プレビューでマスクのノードやハンドルを操作し、キーフレームで形を変えて字幕の表示範囲を調整できます。' },
        ],
      },
      dsl: {
        title: '字幕エフェクト用 DSL',
        description: '再利用できる字幕アニメーションを .aegifx で記述できます。エフェクトライブラリで下書きをプレビューし、タイムラインに適用した各インスタンスの設定を個別に調整できます。',
        highlights: [
          { title: '非破壊のインスタンス', description: '適用ごとに独立したインスタンスを作成します。調整やトリミング、無効化をしても、スクリプトのテンプレートと既存のキーフレームは引き続き編集できます。' },
          { title: '宣言型', description: 'プロパティ、キーフレーム、時間区間で動きを記述します。コードやパラメーターを変えるとプレビューに反映されます。' },
          { title: '順序付きのネイティブチャンネル', description: 'スクリプトと手動アニメーションを下から順に合成します。倍率の適用と絶対値での上書きは、並び順によって変わります。' },
          { title: 'ネイティブの時間配分', description: '固定区間は指定した長さを使い、残りを可変区間の重みで振り分けます。余裕があれば、動きの速さを保ったままインスタンスを短くできます。' },
        ],
      },
      effectLibrary: {
        title: 'エフェクトライブラリの受け渡し',
        description: 'オチに使った金色のスタイルと「笑点弹入」のスクリプト。両方にチェックを入れれば、一つの .aegilibrary ファイルにまとめて相手に渡せます。',
        highlights: [
          { title: 'フォントも一緒に渡せる', description: 'Aegisub ではスタイル管理、フォント収集、Automation でそれぞれ素材を扱います。AegiNext ではフォントまで同じパッケージに入るので、受け取った人は読み込めばすぐにアプリで使えます。' },
          { title: '同じ名前があっても選べる', description: '読み込む前に新規項目と名前が重なる項目を確認できます。新しいスクリプトだけ追加して手元のスタイルを残すことも、まとめて入れ替えることもできます。' },
        ],
      },
      livePreview: {
        title: 'なめらかなリアルタイムプレビュー',
        description: '「なんかもし Nano が」から「多分通報されてるよね」まで再生して、日本語と中国語の字幕が声に合っているか確認。聞き返したいところへは、再生ヘッドをドラッグして戻れます。',
        highlights: [
          { title: '二つのトラックを同じ画面で確認', description: 'Aegisub でも ASS 字幕をプレビューできます。AegiNext は原文と訳文を別々のトラックで編集できるので、位置やキーフレームを動かした後も、二つの字幕の重なりがその場で分かります。' },
          { title: '動かすときは軽く、止めたら鮮明に', description: '再生ヘッドのドラッグ中は一時的に解像度を下げ、離すと選んだ画質に戻ります。対応環境では映像をハードウェアでデコードし、GPU で字幕と合成します。' },
        ],
      },
      videoExport: {
        title: 'ハードウェアで字幕を焼き込む',
        description: '字幕が仕上がったら「字幕を焼き込む」を選びます。対応機器なら GPU でエンコードでき、試写用に急いで書き出したいときは速度を「超高速」にできます。',
        highlights: [
          { title: '編集画面から動画を書き出す', description: 'Aegisub で作った字幕は通常、外部のエンコーダーで焼き込みます。AegiNext では形式とビットレートを選んでそのまま書き出せます。切り替え可能な字幕を内蔵するだけなら、映像も音声も再エンコードせずに済みます。' },
          { title: 'エンコードをハードウェアに任せる', description: 'H.264 や HEVC には、対応する Mac なら VideoToolbox、Windows なら NVENC、QSV、AMF が使えます。VideoToolbox のハードウェアデコード時は、今のフレームに字幕を重ねながら次のフレームを先読みします。' },
        ],
      },
      mcp: {
        title: 'デスクトップ版のローカル MCP',
        description: '接続したアシスタントは、開いているプロジェクトで文字起こしや翻訳を行えます。結果を字幕トラックに入れ、プレビュー画像で配置を確認できます。',
        highlights: [
          { title: 'ローカルクライアントをワンクリックで設定', description: '「設定 → MCP」でサポートを有効にし、クライアントを検出します。ChatGPT / Codex、Claude Code、DeepSeek Harness、Google Antigravity、WorkBuddy の対象行で「登録」を選ぶと接続設定が書き込まれます。その後、クライアント側で MCP を再読み込みします。' },
          { title: '字幕制作の Skill をワンクリックで追加', description: '同じ行の「Skill をインストール」から同梱の aeginext-mcp を追加します。新しいセッションでアシスタントにこの Skill を使うよう指示できます。' },
        ],
      },
      onnx: {
        title: 'ONNX によるスマートスナップ',
        description: 'Koumori は端末上で 10 ミリ秒間隔の音響特徴量を抽出し、話し始めと話し終わりの位置を予測します。字幕の端を対応する予測位置に近づけると、そこにスナップします。',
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
      description: '字幕の塗りを変え、拡大率のキーフレームを追加します。タイムラインではスクリプトと手動のエフェクトが字幕クリップの上に重なります。',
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
      description: '『被搭讪了』の日本語と中国語の字幕をタイムラインに合わせて再生します。一つ前のセリフに戻して一時停止し、画質メニューから 1080p に切り替えます。',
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
    featuresTitle: 'From timing to delivery',
    features: {
      timing: {
        title: 'Nonlinear subtitle timeline editing',
        description: 'Put the original text, translation, and narration on separate tracks. Drag subtitle clips to move or trim them, using the waveform and spectrogram to line them up and snap to other clip edges.',
      },
      styleDefinition: {
        title: 'Define subtitle styles',
        description: 'In 被搭讪了, the Chinese dialogue is cream. Duplicate that style and change the text to gold to make the punchline stand out.',
        highlights: [
          { title: 'Place subtitles in the frame', description: 'Aegisub uses ASS alignment and positioning tags. Here, Shift-Alt-click a point on the nine-point grid to move the subtitle there. Set a reference resolution and choose how much the text scales with the frame’s width or height.' },
          { title: 'Change a whole track at once', description: 'Right-click the Chinese track, choose a style and click Yes to recolor its existing lines. Turn on automatic track styles to use it for new lines too. The Japanese track keeps its own size and color.' },
        ],
      },
      karaoke: {
        title: 'Karaoke lyrics',
        description: 'Try the line “永い永い夜 超えてきたよ” from 夜更けの旋律. Split “永い” to time each character to the beat, or join it for a continuous phrase. Drag out “夜” to match the held note, then play back the line to see the color sweep.',
        highlights: [
          { title: 'Time each character to the beat', description: 'Split the selected group into equal durations. Characters with combining marks and emoji stay whole, and each new group gets its own start and end.' },
          { title: 'Keep a continuous phrase together', description: 'Merge adjoining text with matching highlight modes when their timings meet. Each character can still have its own highlight appearance.' },
        ],
      },
      styling: {
        title: 'Subtitle keyframe effects',
        description: 'Each subtitle clip has its own effect rows. Select a property to edit its animation on the timeline while checking the video preview.',
        highlights: [
          { title: 'Edit keyframes and curves directly', description: 'Expand a clip’s effect row to edit position, scale, and rotation keyframes. Shape the X, Y, and Z rotation curves independently.' },
          { title: 'Animate selected words in place', description: 'Create a text range to move, scale, or rotate a few words independently, using their positions and spacing in the existing layout.' },
          { title: 'Animate vector masks with the picture', description: 'Drag mask nodes and handles in the video preview. Add keyframes to reshape the mask and control where the subtitle is visible as the picture changes.' },
        ],
      },
      dsl: {
        title: 'Effect scripting DSL',
        description: 'Write reusable subtitle animations in .aegifx. Adjust parameters and preview the draft in the Effect Library, then tune each applied effect independently on the timeline.',
        highlights: [
          { title: 'Non-destructive instances', description: 'Each application creates an independent instance. Tweak, trim, or disable it while keeping the template and native keyframes editable.' },
          { title: 'Declarative scripts', description: 'Describe properties, keyframes, and segments. The preview updates when the source or parameters change.' },
          { title: 'Native ordered channel stack', description: 'Scripts and manual animation share a bottom-to-top stack. Reordering determines whether a factor is applied or an absolute value takes precedence.' },
          { title: 'Native flexible timing', description: 'Fixed segments retain their duration when there is room. Flexible segments share the time left by weight, preserving the motion when the available hold gets shorter.' },
        ],
      },
      effectLibrary: {
        title: 'Import and export your effect library',
        description: 'To share the gold punchline and its pop-in effect from 被搭讪了, tick the style and script. They travel together in one .aegilibrary file.',
        highlights: [
          { title: 'Pack the fonts too', description: 'In Aegisub you gather these assets through Styles Manager, Fonts Collector and Automation. AegiNext can bundle the fonts with the style and script, so your teammate can use them as soon as they import the package.' },
          { title: 'Choose what to replace', description: 'Check the import preview for names you already have. You can take the new script and keep your own style, or replace it with the version in the package.' },
        ],
      },
      livePreview: {
        title: 'Smooth real-time preview',
        description: 'Play the exchange in 被搭讪了 and listen for the punchline. You can see whether the Chinese and Japanese lines land on the same beat, then drag the playhead back to hear it again.',
        highlights: [
          { title: 'Watch both tracks together', description: 'Aegisub gives you a live ASS preview. Here you can edit the original and translation on separate tracks and see both in the same frame. Move a line or adjust a keyframe to see where the subtitles overlap.' },
          { title: 'Scrub quickly, then check the detail', description: 'Preview resolution drops while you drag the playhead and returns to your chosen setting when you let go. On supported hardware, the editor can decode video in hardware and composite the subtitles on the GPU.' },
        ],
      },
      videoExport: {
        title: 'Hardware-accelerated encoding',
        description: 'When the timing looks right, choose Burn in subtitles. On supported hardware, turn on GPU encoding and pick Superfast for a quick review copy.',
        highlights: [
          { title: 'Finish the video in the editor', description: 'Subtitles made in Aegisub usually go to an external encoder for burn-in. Here you can choose the format and bitrate and start the encode. For switchable subtitles, you can copy the original video and audio straight into the output.' },
          { title: 'Put the hardware encoder to work', description: 'For H.264 and HEVC, compatible devices can use VideoToolbox on Mac or NVENC, QSV or AMF on Windows. With VideoToolbox hardware decoding, the next frame can be read while subtitles are drawn on the current one.' },
        ],
      },
      mcp: {
        title: 'Local MCP on desktop',
        description: 'Connect an assistant to transcribe or translate dialogue in an open project, put the result on a subtitle track, and capture preview frames to check the layout.',
        highlights: [
          { title: 'Register a local harness in one click', description: 'Enable MCP and detect clients in Settings → MCP. Click Register on the row for ChatGPT / Codex, Claude Code, DeepSeek Harness, Google Antigravity, or WorkBuddy to write the connection settings. Then reload MCP in the client.' },
          { title: 'Install the subtitle Skill in one click', description: 'Click Install Skill on the same row to install the bundled aeginext-mcp. Start a new client session and ask the assistant to use it.' },
        ],
      },
      onnx: {
        title: 'ONNX smart snapping',
        description: 'Koumori extracts audio features locally in 10 ms steps to predict where speech starts and ends. Drag a subtitle edge near the matching point to snap it into place.',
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
      description: 'Change the subtitle fill and add scale keyframes. The timeline stacks scripted and native effects above the parent subtitle clip.',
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
      description: 'Play the Chinese and Japanese tracks from 被搭讪了 alongside the timeline. Drag back to the previous line, pause and choose 1080p from the preview quality menu.',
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
