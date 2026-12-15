import {Config} from '@remotion/cli/config';
// Use a preinstalled Chrome when one is given; otherwise Remotion downloads its own.
if (process.env.REMOTION_BROWSER_EXECUTABLE) Config.setBrowserExecutable(process.env.REMOTION_BROWSER_EXECUTABLE);
Config.setVideoImageFormat('jpeg');
Config.setConcurrency(4);
