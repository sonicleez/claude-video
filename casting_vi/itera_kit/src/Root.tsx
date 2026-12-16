import {Composition} from 'remotion';
import {FPS, W, H} from './brand';
import {Day01, DAY01_DURATION} from './days/Day01';
import {Short, ShortProps, shortDuration} from './Short';
import {Reel, reelDuration} from './Reel';
import {Scenic, scenicDuration} from './Scenic';
import {Story, storyDuration, EndIllustration} from './Story';
import {Tutorial, tutorialDuration} from './Tutorial';
import {StickExplainer, exDuration} from './StickExplainer';
import {PixelExplainer} from './PixelExplainer';
import {PixelSkit, skitDuration} from './PixelSkit';
// Day01 = hand-built kit layout. Short = data-driven template for daily videos (props from assets/make_short.py).
const SAMPLE: ShortProps = {id: 'sample', tag: 'MẪU', index: '00', hook: ['ITERA'], segs: [], endKit: false};
export const RemotionRoot = () => (
  <>
    <Composition id="Day01" component={Day01} durationInFrames={DAY01_DURATION} fps={FPS} width={W} height={H} />
    <Composition id="Short" component={Short as any} durationInFrames={300} fps={FPS} width={W} height={H} defaultProps={SAMPLE as any}
      calculateMetadata={({props}) => ({durationInFrames: shortDuration(props as any)})} />
    <Composition id="Reel" component={Reel as any} durationInFrames={300} fps={FPS} width={W} height={H}
      defaultProps={{id: 'sample', tag: '', chapters: [], endLines: ['Một kịch bản.', 'MỌI GIỌNG.']} as any}
      calculateMetadata={({props}) => ({durationInFrames: reelDuration(props as any)})} />
    <Composition id="Scenic" component={Scenic as any} durationInFrames={300} fps={FPS} width={W} height={H}
      defaultProps={{id: 'sample', scenes: [], end: {word: '', line: '', label: '', media: '', kind: 'video', voiceDur: 1, words: []}} as any}
      calculateMetadata={({props}) => ({durationInFrames: scenicDuration(props as any)})} />
    <Composition id="Story" component={Story as any} durationInFrames={300} fps={FPS} width={W} height={H}
      defaultProps={{id: 'sample', title: '', titleDur: 1, lines: [], endDur: 1} as any}
      calculateMetadata={({props}) => ({durationInFrames: storyDuration(props as any)})} />
    <Composition id="StoryEndCard" component={((pr: any) => <EndIllustration t={4} lead={pr.lead} />) as any} durationInFrames={1} fps={FPS} width={W} height={H} defaultProps={{lead: 'Giọng đọc bạn vừa nghe'} as any} />
    <Composition id="StickExplainer" component={StickExplainer as any} durationInFrames={300} fps={FPS} width={W} height={H}
      defaultProps={{scenes: [{start: 0, voiceStart: 0, voiceDur: 1}], endStart: 9, total: 10} as any}
      calculateMetadata={({props}) => ({durationInFrames: exDuration(props as any)})} />
    <Composition id="PixelSkit" component={PixelSkit as any} durationInFrames={300} fps={FPS} width={W} height={H}
      calculateMetadata={({props}) => ({durationInFrames: skitDuration(props as any)})} defaultProps={{} as any} />
    <Composition id="PixelExplainer" component={PixelExplainer as any} durationInFrames={300} fps={FPS} width={W} height={H}
      defaultProps={{scenes: [{start: 0, voiceStart: 0, voiceDur: 1}], endStart: 9, total: 10} as any}
      calculateMetadata={({props}) => ({durationInFrames: exDuration(props as any)})} />
    <Composition id="Tutorial" component={Tutorial as any} durationInFrames={300} fps={FPS} width={W} height={H}
      defaultProps={{id: 'sample', steps: [], outro: {caption: '', voiceDur: 1}} as any}
      calculateMetadata={({props}) => ({durationInFrames: tutorialDuration(props as any)})} />
  </>
);
