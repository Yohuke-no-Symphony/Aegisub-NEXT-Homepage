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
  features: Record<'styling' | 'dsl' | 'mcp' | 'timing' | 'onnx', HomeFeatureCopy>;
  demoControls: DemoControlsCopy;
  mcpDemo: McpDemoCopy;
  timelineDemo: TimelineDemoCopy;
  styleDemo: StyleDemoCopy;
  dslDemo: DslDemoCopy;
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
    featuresTitle: '编辑字幕',
    features: {
      timing: {
        title: '非线性字幕轴编辑',
        description: '把原文、译文和旁白放在不同轨道，直接拖动字幕片段来移动或裁剪。波形和语谱图同轴显示，拖动时可吸附到其他片段的边界。',
      },
      styling: {
        title: '字幕样式和特效',
        description: '字幕片段有自己的特效行。选择要调整的属性，就能在时间线上改动画，并对照视频预览。',
        highlights: [
          { title: '直接编辑关键帧和曲线', description: '展开片段的特效行，调整位置、缩放和旋转的关键帧。旋转的 X、Y、Z 分量可分别编辑曲线。' },
          { title: '给选中字词做局部动画', description: '创建一个文字范围后，可以单独移动、缩放或旋转这几个字，局部变换沿用原有排版和占位。' },
          { title: '在项目间复用轨道样式', description: '从样式库给轨道设定预设，可套用到已有字幕，也可只作为新片段的默认样式。工程保存独立的样式快照。' },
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
      timingDescription: '选中中文片段，拖动整体并调整右边缘，让它与日文原文对齐。',
      snapDescription: '将字幕右边缘拖近预测终点，边缘自动跳到标记处。',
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
      sampleStyle: '默认',
      sampleText: '字幕特效',
      timeline: '时间线',
      nativeScale: '原生缩放',
      fixedCompletionHint: '固定时长，单位使用 s 或 ms。',
      flexCompletionHint: '按权重分配片段的剩余时长。',
      description: '写入 v3 脚本，通过代码提示选中并插入 flex 1。提高预览缩放幅度后，禁用脚本实例、交换通道顺序，再把实例从 2 秒缩短到 1.2 秒。',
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
    featuresTitle: '字幕編集の機能',
    features: {
      timing: {
        title: '字幕タイムラインのノンリニア編集',
        description: '原文、訳文、ナレーションを別々のトラックに置き、字幕クリップをドラッグして移動やトリミングができます。波形とスペクトログラムを見ながら、別のクリップの端にスナップできます。',
      },
      styling: {
        title: '字幕のスタイルとエフェクト',
        description: '各字幕クリップにエフェクト行があります。プロパティを選び、映像プレビューを見ながらタイムラインで動きを調整できます。',
        highlights: [
          { title: 'キーフレームと曲線を直接編集', description: 'クリップのエフェクト行を展開して、位置・拡大率・回転のキーフレームを調整できます。回転の X・Y・Z の曲線は個別に編集できます。' },
          { title: '選んだ文字だけを動かす', description: '文字範囲を作ると、その部分の移動、拡大、回転を個別に設定できます。変形には元の文字配置が使われます。' },
          { title: 'トラックのスタイルをプロジェクト間で再利用', description: 'スタイルライブラリのプリセットを既存の字幕に適用したり、新規クリップの既定値にしたりできます。プロジェクトにはスタイルのコピーが保存されます。' },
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
      timingDescription: '中国語の字幕を選択して移動し、右端をドラッグして日本語の字幕にそろえます。',
      snapDescription: '字幕の右端を終了候補に近づけると、マーカー位置にスナップします。',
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
      sampleStyle: '既定',
      sampleText: '字幕エフェクト',
      timeline: 'タイムライン',
      nativeScale: '標準の拡大率',
      fixedCompletionHint: '固定の長さ。単位は s または ms です。',
      flexCompletionHint: 'この重みに応じてクリップの残り時間を割り当てます。',
      description: 'v3 スクリプトを入力し、補完候補から flex 1 を挿入します。拡大率を上げ、インスタンスを無効にし、チャンネルの順序を入れ替えて、長さを 2 秒から 1.2 秒に短縮します。',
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
    featuresTitle: 'Subtitle editing',
    features: {
      timing: {
        title: 'Nonlinear subtitle timeline editing',
        description: 'Put the original text, translation, and narration on separate tracks. Drag subtitle clips to move or trim them, using the waveform and spectrogram to line them up and snap to other clip edges.',
      },
      styling: {
        title: 'Subtitle styles and effects',
        description: 'Each subtitle clip has its own effect rows. Select a property to edit its animation on the timeline while checking the video preview.',
        highlights: [
          { title: 'Edit keyframes and curves directly', description: 'Expand a clip’s effect row to edit position, scale, and rotation keyframes. Shape the X, Y, and Z rotation curves independently.' },
          { title: 'Animate selected words in place', description: 'Create a text range to move, scale, or rotate a few words independently, using their positions and spacing in the existing layout.' },
          { title: 'Reuse track styles across projects', description: 'Apply a style library preset to existing subtitles or use it as the default for new clips. The project saves its own copy of the style.' },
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
      timingDescription: 'Select the Chinese clip, drag it into place, then trim its right edge to match the Japanese line.',
      snapDescription: 'Drag the right edge of the subtitle near the predicted end, and it jumps to the marker.',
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
      sampleStyle: 'Default',
      sampleText: 'Subtitle effects',
      timeline: 'Timeline',
      nativeScale: 'Native scale',
      fixedCompletionHint: 'Fixed duration; seconds or milliseconds.',
      flexCompletionHint: 'Share all remaining clip time using this weight.',
      description: 'Write a v3 script and insert flex 1 from the completion list. Raise the preview scale, disable the instance, reorder the channels, and trim the instance from 2 seconds to 1.2 seconds.',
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
