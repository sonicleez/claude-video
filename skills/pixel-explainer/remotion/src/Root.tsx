import {Composition} from 'remotion';
import {FPS, W, H} from './brand';
import {StickExplainer, exDuration} from './StickExplainer';
import {PixelExplainer} from './PixelExplainer';
import {HuiExplainer} from './HuiExplainer';
import {OtoTaxiExplainer} from './OtoTaxiExplainer';
import {SchoolExplainer} from './SchoolExplainer';
import {XeMayExplainer} from './XeMayExplainer';
import {SaleExplainer} from './SaleExplainer';
import {SaleCityExplainer} from './SaleCityExplainer';
import {FiveMillionExplainer} from './FiveMillionExplainer';
import {ThreePathsExplainer} from './ThreePathsExplainer';
import {CutExplainer} from './CutExplainer';
import {FreelanceExplainer} from './FreelanceExplainer';
import {KidsMoneyExplainer} from './KidsMoneyExplainer';
import {InflationExplainer} from './InflationExplainer';
import {OldCarExplainer} from './OldCarExplainer';
import {TwoTeachersExplainer} from './TwoTeachersExplainer';
import {ThreeLessonsExplainer} from './ThreeLessonsExplainer';
import {FourThingsExplainer} from './FourThingsExplainer';
import {BietThieuExplainer} from './BietThieuExplainer';
import {BossHrSkit} from './BossHrSkit';
import {BossHrClip} from './BossHrClip';
import {BossHrClip2} from './BossHrClip2';
import {BossHrToon} from './BossHrToon';
import {BossHrAnime} from './BossHrAnime';
import {FatherSays} from './FatherSays';
import {FatherSays2} from './FatherSays2';
import {FourLessons} from './FourLessons';
import {MotherInLaw} from './MotherInLaw';
import {WeddingMoney} from './WeddingMoney';
import {SharedHome} from './SharedHome';
import {SalaryP1, SalaryP2, AtmEp, GoldEp, LoanP1, LoanP2, SpoilEp, GioEp, GioB} from './SalaryEp';
import {FlatCastBoard, ChibiS1Board, ChibiS1Cast} from './FlatCast';
import {Cartoon2DBoard, CastingSoftBoard, AiDirectionsPreview} from './Cartoon2D';
import {AiBScene1, AiBScene2, AiBScene3} from './AiBPreview';
import {ChannelAvatar, ChannelBanner, CoverTemplate} from './ChannelKit';
import {ParentFight} from './ParentFight';
import {AnimeSprite, AnimeBg, SPRITES, BGS, AnimeSpriteS1, S1SPRITES} from './AnimeAssets';
import {PixelfxSkit, fxSkitDuration} from './PixelfxSkit';
const SAMPLE = {scenes: [{start: 0, voiceStart: 0, voiceDur: 1}], endStart: 9, total: 10};
export const RemotionRoot = () => (
  <>
    <Composition id="PixelExplainer" component={PixelExplainer as any} durationInFrames={300} fps={FPS} width={W} height={H}
      defaultProps={SAMPLE as any} calculateMetadata={({props}) => ({durationInFrames: exDuration(props as any)})} />
    <Composition id="StickExplainer" component={StickExplainer as any} durationInFrames={300} fps={FPS} width={W} height={H}
      defaultProps={SAMPLE as any} calculateMetadata={({props}) => ({durationInFrames: exDuration(props as any)})} />
    <Composition id="HuiExplainer" component={HuiExplainer as any} durationInFrames={300} fps={FPS} width={W} height={H}
      defaultProps={SAMPLE as any} calculateMetadata={({props}) => ({durationInFrames: exDuration(props as any)})} />
    <Composition id="OtoTaxiExplainer" component={OtoTaxiExplainer as any} durationInFrames={300} fps={FPS} width={W} height={H}
      defaultProps={SAMPLE as any} calculateMetadata={({props}) => ({durationInFrames: exDuration(props as any)})} />
    <Composition id="SchoolExplainer" component={SchoolExplainer as any} durationInFrames={300} fps={FPS} width={W} height={H}
      defaultProps={SAMPLE as any} calculateMetadata={({props}) => ({durationInFrames: exDuration(props as any)})} />
    <Composition id="XeMayExplainer" component={XeMayExplainer as any} durationInFrames={300} fps={FPS} width={W} height={H}
      defaultProps={SAMPLE as any} calculateMetadata={({props}) => ({durationInFrames: exDuration(props as any)})} />
    <Composition id="SaleExplainer" component={SaleExplainer as any} durationInFrames={300} fps={FPS} width={W} height={H}
      defaultProps={SAMPLE as any} calculateMetadata={({props}) => ({durationInFrames: exDuration(props as any)})} />
    <Composition id="SaleCityExplainer" component={SaleCityExplainer as any} durationInFrames={300} fps={FPS} width={W} height={H}
      defaultProps={SAMPLE as any} calculateMetadata={({props}) => ({durationInFrames: exDuration(props as any)})} />
    <Composition id="FiveMillionExplainer" component={FiveMillionExplainer as any} durationInFrames={300} fps={FPS} width={W} height={H}
      defaultProps={SAMPLE as any} calculateMetadata={({props}) => ({durationInFrames: exDuration(props as any)})} />
    <Composition id="ThreePathsExplainer" component={ThreePathsExplainer as any} durationInFrames={300} fps={FPS} width={W} height={H}
      defaultProps={SAMPLE as any} calculateMetadata={({props}) => ({durationInFrames: exDuration(props as any)})} />
    <Composition id="CutExplainer" component={CutExplainer as any} durationInFrames={300} fps={FPS} width={W} height={H}
      defaultProps={SAMPLE as any} calculateMetadata={({props}) => ({durationInFrames: exDuration(props as any)})} />
    <Composition id="FreelanceExplainer" component={FreelanceExplainer as any} durationInFrames={300} fps={FPS} width={W} height={H}
      defaultProps={SAMPLE as any} calculateMetadata={({props}) => ({durationInFrames: exDuration(props as any)})} />
    <Composition id="KidsMoneyExplainer" component={KidsMoneyExplainer as any} durationInFrames={300} fps={FPS} width={W} height={H}
      defaultProps={SAMPLE as any} calculateMetadata={({props}) => ({durationInFrames: exDuration(props as any)})} />
    <Composition id="InflationExplainer" component={InflationExplainer as any} durationInFrames={300} fps={FPS} width={W} height={H}
      defaultProps={SAMPLE as any} calculateMetadata={({props}) => ({durationInFrames: exDuration(props as any)})} />
    <Composition id="OldCarExplainer" component={OldCarExplainer as any} durationInFrames={300} fps={FPS} width={W} height={H}
      defaultProps={SAMPLE as any} calculateMetadata={({props}) => ({durationInFrames: exDuration(props as any)})} />
    <Composition id="TwoTeachersExplainer" component={TwoTeachersExplainer as any} durationInFrames={300} fps={FPS} width={W} height={H}
      defaultProps={SAMPLE as any} calculateMetadata={({props}) => ({durationInFrames: exDuration(props as any)})} />
    <Composition id="ThreeLessonsExplainer" component={ThreeLessonsExplainer as any} durationInFrames={300} fps={FPS} width={W} height={H}
      defaultProps={SAMPLE as any} calculateMetadata={({props}) => ({durationInFrames: exDuration(props as any)})} />
    <Composition id="FourThingsExplainer" component={FourThingsExplainer as any} durationInFrames={300} fps={FPS} width={W} height={H}
      defaultProps={SAMPLE as any} calculateMetadata={({props}) => ({durationInFrames: exDuration(props as any)})} />
    <Composition id="BietThieuExplainer" component={BietThieuExplainer as any} durationInFrames={300} fps={FPS} width={W} height={H}
      defaultProps={SAMPLE as any} calculateMetadata={({props}) => ({durationInFrames: exDuration(props as any)})} />
    <Composition id="BossHrSkit" component={BossHrSkit as any} durationInFrames={300} fps={FPS} width={W} height={H}
      defaultProps={SAMPLE as any} calculateMetadata={({props}) => ({durationInFrames: exDuration(props as any)})} />
    <Composition id="BossHrClip" component={BossHrClip as any} durationInFrames={300} fps={FPS} width={W} height={H}
      defaultProps={SAMPLE as any} calculateMetadata={({props}) => ({durationInFrames: exDuration(props as any)})} />
    <Composition id="BossHrClip2" component={BossHrClip2 as any} durationInFrames={300} fps={FPS} width={W} height={H}
      defaultProps={SAMPLE as any} calculateMetadata={({props}) => ({durationInFrames: exDuration(props as any)})} />
    <Composition id="BossHrToon" component={BossHrToon as any} durationInFrames={300} fps={FPS} width={W} height={H}
      defaultProps={SAMPLE as any} calculateMetadata={({props}) => ({durationInFrames: exDuration(props as any)})} />
    <Composition id="BossHrAnime" component={BossHrAnime as any} durationInFrames={300} fps={FPS} width={W} height={H}
      defaultProps={SAMPLE as any} calculateMetadata={({props}) => ({durationInFrames: exDuration(props as any)})} />
    <Composition id="ParentFight" component={ParentFight as any} durationInFrames={300} fps={FPS} width={W} height={H}
      defaultProps={SAMPLE as any} calculateMetadata={({props}) => ({durationInFrames: exDuration(props as any)})} />
      <Composition id="FatherSays" component={FatherSays as any} durationInFrames={300} fps={FPS} width={W} height={H}
      defaultProps={SAMPLE as any} calculateMetadata={({props}) => ({durationInFrames: exDuration(props as any)})} />
      <Composition id="FatherSays2" component={FatherSays2 as any} durationInFrames={300} fps={FPS} width={W} height={H}
      defaultProps={SAMPLE as any} calculateMetadata={({props}) => ({durationInFrames: exDuration(props as any)})} />
      <Composition id="FourLessons" component={FourLessons as any} durationInFrames={300} fps={FPS} width={W} height={H}
      defaultProps={SAMPLE as any} calculateMetadata={({props}) => ({durationInFrames: exDuration(props as any)})} />
      <Composition id="MotherInLaw" component={MotherInLaw as any} durationInFrames={300} fps={FPS} width={W} height={H}
      defaultProps={SAMPLE as any} calculateMetadata={({props}) => ({durationInFrames: exDuration(props as any)})} />
      <Composition id="WeddingMoney" component={WeddingMoney as any} durationInFrames={300} fps={FPS} width={W} height={H}
      defaultProps={SAMPLE as any} calculateMetadata={({props}) => ({durationInFrames: exDuration(props as any)})} />
      <Composition id="SharedHome" component={SharedHome as any} durationInFrames={300} fps={FPS} width={W} height={H}
      defaultProps={SAMPLE as any} calculateMetadata={({props}) => ({durationInFrames: exDuration(props as any)})} />
      <Composition id="SalaryP1" component={SalaryP1 as any} durationInFrames={300} fps={FPS} width={W} height={H}
      defaultProps={SAMPLE as any} calculateMetadata={({props}) => ({durationInFrames: exDuration(props as any)})} />
      <Composition id="SalaryP2" component={SalaryP2 as any} durationInFrames={300} fps={FPS} width={W} height={H}
      defaultProps={SAMPLE as any} calculateMetadata={({props}) => ({durationInFrames: exDuration(props as any)})} />
      <Composition id="AtmEp" component={AtmEp as any} durationInFrames={300} fps={FPS} width={W} height={H}
      defaultProps={SAMPLE as any} calculateMetadata={({props}) => ({durationInFrames: exDuration(props as any)})} />
      <Composition id="LoanP1" component={LoanP1 as any} durationInFrames={300} fps={FPS} width={W} height={H}
      defaultProps={SAMPLE as any} calculateMetadata={({props}) => ({durationInFrames: exDuration(props as any)})} />
      <Composition id="LoanP2" component={LoanP2 as any} durationInFrames={300} fps={FPS} width={W} height={H}
      defaultProps={SAMPLE as any} calculateMetadata={({props}) => ({durationInFrames: exDuration(props as any)})} />
      <Composition id="SpoilEp" component={SpoilEp as any} durationInFrames={300} fps={FPS} width={W} height={H}
      defaultProps={SAMPLE as any} calculateMetadata={({props}) => ({durationInFrames: exDuration(props as any)})} />
      <Composition id="GioEp" component={GioEp as any} durationInFrames={300} fps={FPS} width={W} height={H}
      defaultProps={SAMPLE as any} calculateMetadata={({props}) => ({durationInFrames: exDuration(props as any)})} />
      <Composition id="GioB" component={GioB as any} durationInFrames={300} fps={FPS} width={W} height={H}
      defaultProps={SAMPLE as any} calculateMetadata={({props}) => ({durationInFrames: exDuration(props as any)})} />
      <Composition id="GoldEp" component={GoldEp as any} durationInFrames={300} fps={FPS} width={W} height={H}
      defaultProps={SAMPLE as any} calculateMetadata={({props}) => ({durationInFrames: exDuration(props as any)})} />
    <Composition id="AnimeSpriteS1" component={AnimeSpriteS1} durationInFrames={S1SPRITES.length} fps={30} width={320} height={800} />
    <Composition id="ChannelAvatar" component={ChannelAvatar} durationInFrames={1} fps={30} width={1080} height={1080} />
    <Composition id="ChannelBanner" component={ChannelBanner} durationInFrames={1} fps={30} width={2560} height={1440} />
    <Composition id="CoverTemplate" component={CoverTemplate as any} durationInFrames={1} fps={30} width={1080} height={1920} />
    <Composition id="ChibiS1Cast" component={ChibiS1Cast} durationInFrames={1} fps={30} width={1920} height={1990} />
    <Composition id="ChibiS1Board" component={ChibiS1Board} durationInFrames={1} fps={30} width={1910} height={1180} />
    <Composition id="AiBScene1" component={AiBScene1} durationInFrames={90} fps={30} width={1080} height={1920} />
    <Composition id="AiBScene2" component={AiBScene2} durationInFrames={90} fps={30} width={1080} height={1920} />
    <Composition id="AiBScene3" component={AiBScene3} durationInFrames={90} fps={30} width={1080} height={1920} />
    <Composition id="AiDirectionsPreview" component={AiDirectionsPreview} durationInFrames={1} fps={30} width={1940} height={1080} />
    <Composition id="CastingSoftBoard" component={CastingSoftBoard} durationInFrames={1} fps={30} width={1940} height={1880} />
    <Composition id="Cartoon2DBoard" component={Cartoon2DBoard} durationInFrames={1} fps={30} width={1920} height={1220} />
    <Composition id="FlatCastBoard" component={FlatCastBoard} durationInFrames={1} fps={30} width={1910} height={1180} />
    <Composition id="AnimeSprite" component={AnimeSprite} durationInFrames={SPRITES.length} fps={30} width={320} height={800} />
    <Composition id="AnimeBg" component={AnimeBg} durationInFrames={BGS.length} fps={30} width={720} height={1280} />
    <Composition id="PixelfxSkit" component={PixelfxSkit as any} durationInFrames={300} fps={FPS} width={W} height={H}
      defaultProps={{} as any} calculateMetadata={({props}) => ({durationInFrames: fxSkitDuration(props as any)})} />
  </>
);
