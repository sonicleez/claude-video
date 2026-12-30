import {Composition} from 'remotion';
import {FPS, W, H} from './brand';
import {Day01, DAY01_DURATION} from './days/Day01';
import {Short, ShortProps, shortDuration} from './Short';
import {Reel, reelDuration} from './Reel';
import {TikTok, Facebook} from './GetIt';
import {TikTokLive, TIKTOKLIVE_DURATION} from './TikTokLive';
import {YouTubeMystery, YOUTUBEMYSTERY_DURATION} from './YouTubeMystery';
import {IteraStart, ITERASTART_DURATION} from './IteraStart';
import {IteraEmotion, ITERAEMOTION_DURATION} from './IteraEmotion';
import {GetItShort, GETITSHORT_DURATION} from './GetItShort';
import {IteraGuide, ITERAGUIDE_DURATION} from './IteraGuide';
import {IteraTools, ITERATOOLS_DURATION} from './IteraTools';
import {IteraClaude, ITERACLAUDE_DURATION} from './IteraClaude';
import {IteraApi, ITERAAPI_DURATION} from './IteraApi';
import {IteraCapcut, ITERACAPCUT_DURATION} from './IteraCapcut';
import {IteraIntro, ITERAINTRO_DURATION} from './IteraIntro';
import {IteraNight, ITERANIGHT_DURATION} from './IteraNight';
import {D01, D01_DURATION} from './plan30/D01';
import {D05, D05_DURATION} from './plan30/D05';
import {D06, D06_DURATION} from './plan30/D06';
import {D08, D08_DURATION} from './plan30/D08';
import {D11, D11_DURATION} from './plan30/D11';
import {D12, D12_DURATION} from './plan30/D12';
import {D14, D14_DURATION} from './plan30/D14';
import {D15, D15_DURATION} from './plan30/D15';
import {D16, D16_DURATION} from './plan30/D16';
import {D18, D18_DURATION} from './plan30/D18';
import {D19, D19_DURATION} from './plan30/D19';
import {D20, D20_DURATION} from './plan30/D20';
import {D21, D21_DURATION} from './plan30/D21';
import {D23, D23_DURATION} from './plan30/D23';
import {D25, D25_DURATION} from './plan30/D25';
import {D26, D26_DURATION} from './plan30/D26';
import {D28, D28_DURATION} from './plan30/D28';
import {D29, D29_DURATION} from './plan30/D29';
import {D30, D30_DURATION} from './plan30/D30';
import {LinkWorld, LINKWORLD_DURATION} from './LinkWorld';
// Day01 = hand-built kit layout. Short = data-driven template for daily videos (props from assets/make_short.py).
const SAMPLE: ShortProps = {id: 'sample', tag: 'MẪU', index: '00', hook: ['ITERA'], segs: [], endKit: false};
export const RemotionRoot = () => (
  <>
    <Composition id="Day01" component={Day01} durationInFrames={DAY01_DURATION} fps={FPS} width={W} height={H} />
    <Composition id="GetIt" component={TikTok.Component} durationInFrames={TikTok.duration} fps={FPS} width={W} height={H} />
    <Composition id="GetItFacebook" component={Facebook.Component} durationInFrames={Facebook.duration} fps={FPS} width={W} height={H} />
    <Composition id="GetItLinkWorld" component={LinkWorld} durationInFrames={LINKWORLD_DURATION} fps={FPS} width={W} height={H} />
    <Composition id="IteraNight" component={IteraNight} durationInFrames={ITERANIGHT_DURATION} fps={FPS} width={W} height={H} />
    <Composition id="IteraIntro" component={IteraIntro} durationInFrames={ITERAINTRO_DURATION} fps={FPS} width={W} height={H} />
    <Composition id="GetItTikTokLive" component={TikTokLive} durationInFrames={TIKTOKLIVE_DURATION} fps={FPS} width={W} height={H} />
    <Composition id="GetItYouTubeMystery" component={YouTubeMystery} durationInFrames={YOUTUBEMYSTERY_DURATION} fps={FPS} width={W} height={H} />
    <Composition id="IteraStart" component={IteraStart} durationInFrames={ITERASTART_DURATION} fps={FPS} width={W} height={H} />
    <Composition id="IteraEmotion" component={IteraEmotion} durationInFrames={ITERAEMOTION_DURATION} fps={FPS} width={W} height={H} />
    <Composition id="GetItShort" component={GetItShort} durationInFrames={GETITSHORT_DURATION} fps={FPS} width={W} height={H} />
    <Composition id="IteraGuide" component={IteraGuide} durationInFrames={ITERAGUIDE_DURATION} fps={FPS} width={W} height={H} />
    <Composition id="IteraTools" component={IteraTools} durationInFrames={ITERATOOLS_DURATION} fps={FPS} width={W} height={H} />
    <Composition id="IteraClaude" component={IteraClaude} durationInFrames={ITERACLAUDE_DURATION} fps={FPS} width={W} height={H} />
    <Composition id="IteraApi" component={IteraApi} durationInFrames={ITERAAPI_DURATION} fps={FPS} width={W} height={H} />
    <Composition id="IteraCapcut" component={IteraCapcut} durationInFrames={ITERACAPCUT_DURATION} fps={FPS} width={W} height={H} />
    <Composition id="D01" component={D01} durationInFrames={D01_DURATION} fps={FPS} width={W} height={H} />
    <Composition id="D05" component={D05} durationInFrames={D05_DURATION} fps={FPS} width={W} height={H} />
    <Composition id="D06" component={D06} durationInFrames={D06_DURATION} fps={FPS} width={W} height={H} />
    <Composition id="D08" component={D08} durationInFrames={D08_DURATION} fps={FPS} width={W} height={H} />
    <Composition id="D11" component={D11} durationInFrames={D11_DURATION} fps={FPS} width={W} height={H} />
    <Composition id="D12" component={D12} durationInFrames={D12_DURATION} fps={FPS} width={W} height={H} />
    <Composition id="D14" component={D14} durationInFrames={D14_DURATION} fps={FPS} width={W} height={H} />
    <Composition id="D15" component={D15} durationInFrames={D15_DURATION} fps={FPS} width={W} height={H} />
    <Composition id="D16" component={D16} durationInFrames={D16_DURATION} fps={FPS} width={W} height={H} />
    <Composition id="D18" component={D18} durationInFrames={D18_DURATION} fps={FPS} width={W} height={H} />
    <Composition id="D19" component={D19} durationInFrames={D19_DURATION} fps={FPS} width={W} height={H} />
    <Composition id="D20" component={D20} durationInFrames={D20_DURATION} fps={FPS} width={W} height={H} />
    <Composition id="D21" component={D21} durationInFrames={D21_DURATION} fps={FPS} width={W} height={H} />
    <Composition id="D23" component={D23} durationInFrames={D23_DURATION} fps={FPS} width={W} height={H} />
    <Composition id="D25" component={D25} durationInFrames={D25_DURATION} fps={FPS} width={W} height={H} />
    <Composition id="D26" component={D26} durationInFrames={D26_DURATION} fps={FPS} width={W} height={H} />
    <Composition id="D28" component={D28} durationInFrames={D28_DURATION} fps={FPS} width={W} height={H} />
    <Composition id="D29" component={D29} durationInFrames={D29_DURATION} fps={FPS} width={W} height={H} />
    <Composition id="D30" component={D30} durationInFrames={D30_DURATION} fps={FPS} width={W} height={H} />
    <Composition id="Short" component={Short as any} durationInFrames={300} fps={FPS} width={W} height={H} defaultProps={SAMPLE as any}
      calculateMetadata={({props}) => ({durationInFrames: shortDuration(props as any)})} />
    <Composition id="Reel" component={Reel as any} durationInFrames={300} fps={FPS} width={W} height={H}
      defaultProps={{id: 'sample', tag: '', chapters: [], endLines: ['Một kịch bản.', 'MỌI GIỌNG.']} as any}
      calculateMetadata={({props}) => ({durationInFrames: reelDuration(props as any)})} />
  </>
);
